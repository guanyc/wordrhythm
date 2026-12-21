/**
 * Fallback renderer for `/kjv/<book>/<chapter>/<verse>`, plus the audio stream
 * for the children's stories on `/kids-stories`.
 *
 * scripts/kjv-verses.mjs writes one file per verse into `out/`, so the assets
 * binding normally answers these URLs without this code ever running. What is
 * left for the Worker is the address that has no file: a verse number past the
 * end of the chapter, which should land the reader in the chapter rather than
 * on a 404, and any other miss, which gets the site's own 404 body.
 *
 * Keeping the page itself in lib/verse-page.mjs is what stops the pre-rendered
 * files and this fallback from disagreeing about how the same URL looks.
 *
 * Two audio routes read the private `kjvena` R2 bucket:
 *  - `/listen/audio/kids/dayNN.m4a` → `sleep/en_kids/en/dayNN/voice_v4.m4a`
 *    (the 50 children's stories on /kids-stories)
 *  - `/listen/audio/sleep/dayNNN.m4a` → `sleep/top365/developed/dayN/voice_v1.m4a`
 *    (the 365-night Sleep Audio series on /sleep)
 *
 * The bucket holds every paid audio family, so each route only ever reads its
 * own keys — the day is validated against the series length and the key is
 * built from that number, never from the request path. Same-origin only: a page
 * on another site embedding the file sends `Sec-Fetch-Site: cross-site` (or its
 * own Referer) and is refused.
 */

import { versePage } from "../lib/verse-page.mjs";

interface AssetFetcher {
  fetch(input: Request | string | URL, init?: RequestInit): Promise<Response>;
}

interface R2HeadResult {
  size: number;
  httpEtag?: string;
}

interface R2Body {
  size: number;
  httpEtag?: string;
  body: ReadableStream | null;
}

/** The slice of the R2 binding this Worker uses (no @cloudflare/workers-types here). */
interface R2BucketLike {
  head(key: string): Promise<R2HeadResult | null>;
  get(
    key: string,
    options?: { range?: { offset: number; length?: number } },
  ): Promise<R2Body | null>;
}

export interface Env {
  ASSETS: AssetFetcher;
  AUDIO_BUCKET: R2BucketLike;
}

interface BookIndex {
  slug: string;
  name: string;
  abbr: string;
  chapters: number[];
  verses: number;
}

interface Index {
  totalVerses: number;
  books: BookIndex[];
}

// Isolates are long-lived, so the parsed index and the books actually asked for
// stay cached between requests. A single book is ~40 KB; the whole Bible is
// 4.2 MB, which is why the index is loaded on its own.
let indexPromise: Promise<Index> | null = null;
const bookCache = new Map<string, Record<string, string[]>>();

async function assetJson<T>(env: Env, path: string): Promise<T | null> {
  const res = await env.ASSETS.fetch(new URL(path, "https://wordrhythm.app"));
  if (!res.ok) return null;
  return (await res.json()) as T;
}

function loadIndex(env: Env): Promise<Index | null> {
  indexPromise ??= assetJson<Index>(env, "/kjv-data/books.json").then(
    (data) => data ?? ({} as Index),
  );
  return indexPromise.then((data) => (data.books ? data : null));
}

async function loadBook(
  env: Env,
  slug: string,
): Promise<Record<string, string[]> | null> {
  const cached = bookCache.get(slug);
  if (cached) return cached;
  const book = await assetJson<Record<string, string[]>>(
    env,
    `/kjv-data/${slug}.json`,
  );
  if (book) bookCache.set(slug, book);
  return book;
}

function notFoundPage(): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Not found · Word Rhythm</title>
<style>body{margin:0;background:#f7f6f3;color:#1f2430;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;display:grid;place-items:center;min-height:100vh;padding:2rem}main{max-width:28rem;text-align:center}h1{font-size:1.5rem;margin:0 0 .75rem}p{color:#6b7280;line-height:1.6}a{color:#4f46e5;font-weight:600}</style>
</head><body><main><h1>That reference is not in the KJV</h1>
<p>The King James Version has 66 books, 1,189 chapters and 31,102 verses — this address is outside that range.</p>
<p><a href="/kjv">Browse the books</a></p></main></body></html>`;
}

const VERSE_PATH = /^\/kjv\/([a-z0-9-]+)\/(\d{1,3})\/(\d{1,3})\/?$/;

// Same framing guard as public/_headers: _headers rules only reach static asset
// responses, so the Worker attaches them to the HTML pages it renders itself
// (verse fallback, redirect misses and the 404 page).
const FRAME_GUARD_HEADERS: Record<string, string> = {
  "x-frame-options": "SAMEORIGIN",
  "content-security-policy": "frame-ancestors 'self'",
};

// --- Children's stories audio (/kids-stories) ---------------------------------

const KIDS_STORY_COUNT = 50;
const KIDS_STORIES_AUDIO_PATH = /^\/listen\/audio\/kids\/day(\d{2})\.m4a$/;
// Must match scripts/build-kids-stories.py (AUDIO_VERSION) and the app's audio_id
// suffix: the catalogue says sleep_en_kids_day001_v4, the object lives in v4/.
const KIDS_STORIES_AUDIO_VERSION = 4;

// --- Sleep Audio (/sleep) -----------------------------------------------------

const SLEEP_AUDIO_EPISODE_COUNT = 365;
const SLEEP_AUDIO_PATH = /^\/listen\/audio\/sleep\/day(\d{3})\.m4a$/;
// Must match scripts/build-sleep-audio.py (VOICE_VERSION) and the app's Top365
// classic voice: the catalogue says sleep_top365_us_dayN_v1, the object lives in
// voice_v1.m4a (day number unpadded, US series → "developed" variant).
const SLEEP_AUDIO_VOICE_VERSION = 1;

/**
 * True when the request comes from another site embedding the file as media
 * (audio hotlinking). Browsers send `Sec-Fetch-Site: cross-site`; older ones
 * only a foreign Referer. A missing header (direct navigation, some native
 * players) is allowed — this raises the bar, it cannot make a public URL
 * unshareable.
 */
function isCrossSiteMediaRequest(request: Request, url: URL): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return true;
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    const host = new URL(referer).host;
    // apex and www serve the same Worker; both count as "us".
    const bare = (h: string) => h.replace(/^www\./, "");
    return bare(host) !== bare(url.host);
  } catch {
    return true;
  }
}

/**
 * Single `bytes=` range against [total]. Returns null when there is no usable
 * Range header (serve the whole file, which is a valid answer), or
 * "unsatisfiable" for a 416. Multi-range requests are ignored (null) — media
 * elements only ever ask for one.
 */
function parseByteRange(
  header: string | null,
  total: number,
): { start: number; end: number } | "unsatisfiable" | null {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  if (rawStart === "" && rawEnd === "") return "unsatisfiable";
  if (rawStart === "") {
    // Suffix range: the last N bytes (players use this to read the moov atom).
    const suffix = Number(rawEnd);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return "unsatisfiable";
    return { start: Math.max(0, total - suffix), end: total - 1 };
  }
  const start = Number(rawStart);
  const end =
    rawEnd === "" ? total - 1 : Math.min(Number(rawEnd), total - 1);
  if (!Number.isSafeInteger(start) || start < 0 || start > end || start >= total) {
    return "unsatisfiable";
  }
  return { start, end };
}

function audioGuardError(status: 404 | 405 | 403): Response {
  if (status === 405) {
    return new Response("Method not allowed", {
      status: 405,
      headers: { allow: "GET, HEAD", "cache-control": "no-store" },
    });
  }
  if (status === 403) {
    return new Response("This audio can only be played on wordrhythm.app", {
      status: 403,
      headers: { "content-type": "text/plain;charset=utf-8", "cache-control": "no-store" },
    });
  }
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain;charset=utf-8", "cache-control": "no-store" },
  });
}

/** Rejects the request if its method, day range or origin is not allowed. */
function checkAudioRequest(
  request: Request,
  url: URL,
  day: number,
  episodeCount: number,
): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return audioGuardError(405);
  }
  if (day < 1 || day > episodeCount) return audioGuardError(404);
  if (isCrossSiteMediaRequest(request, url)) return audioGuardError(403);
  return null;
}

/** Streams one R2 object as audio/mp4 with HEAD, full and single-range support. */
async function streamAudioObject(
  request: Request,
  env: Env,
  key: string,
): Promise<Response> {
  const head = await env.AUDIO_BUCKET.head(key);
  if (!head) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain;charset=utf-8", "cache-control": "no-store" },
    });
  }
  const total = head.size;

  const headers = new Headers({
    "content-type": "audio/mp4",
    "accept-ranges": "bytes",
    // Same-origin resource: stops another origin loading it as a media source
    // even if the request-header checks above are stripped.
    "cross-origin-resource-policy": "same-origin",
    "x-content-type-options": "nosniff",
    "cache-control": "private, max-age=3600",
  });
  if (head.httpEtag) headers.set("etag", head.httpEtag);

  if (request.method === "HEAD") {
    headers.set("content-length", String(total));
    return new Response(null, { status: 200, headers });
  }

  const range = parseByteRange(request.headers.get("range"), total);
  if (range === "unsatisfiable") {
    headers.set("content-range", `bytes */${total}`);
    return new Response(null, { status: 416, headers });
  }

  if (!range) {
    const obj = await env.AUDIO_BUCKET.get(key);
    if (!obj) {
      return new Response("Not found", {
        status: 404,
        headers: { "content-type": "text/plain;charset=utf-8", "cache-control": "no-store" },
      });
    }
    headers.set("content-length", String(total));
    return new Response(obj.body, { status: 200, headers });
  }

  // Range read: R2 returns just the requested slice, so seeking never pulls
  // the whole 1.6 MB file through the Worker.
  const length = range.end - range.start + 1;
  const obj = await env.AUDIO_BUCKET.get(key, {
    range: { offset: range.start, length },
  });
  if (!obj) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain;charset=utf-8", "cache-control": "no-store" },
    });
  }
  headers.set("content-range", `bytes ${range.start}-${range.end}/${total}`);
  headers.set("content-length", String(length));
  return new Response(obj.body, { status: 206, headers });
}

async function handleKidsStoryAudio(
  request: Request,
  env: Env,
  url: URL,
  day: number,
): Promise<Response> {
  const rejected = checkAudioRequest(request, url, day, KIDS_STORY_COUNT);
  if (rejected) return rejected;
  const key = `sleep/en_kids/en/day${String(day).padStart(2, "0")}/voice_v${KIDS_STORIES_AUDIO_VERSION}.m4a`;
  return streamAudioObject(request, env, key);
}

async function handleSleepAudio(
  request: Request,
  env: Env,
  url: URL,
  day: number,
): Promise<Response> {
  const rejected = checkAudioRequest(request, url, day, SLEEP_AUDIO_EPISODE_COUNT);
  if (rejected) return rejected;
  const key = `sleep/top365/developed/day${day}/voice_v${SLEEP_AUDIO_VOICE_VERSION}.m4a`;
  return streamAudioObject(request, env, key);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const kidsAudioMatch = KIDS_STORIES_AUDIO_PATH.exec(url.pathname);
    if (kidsAudioMatch) {
      return handleKidsStoryAudio(request, env, url, Number(kidsAudioMatch[1]));
    }

    const sleepAudioMatch = SLEEP_AUDIO_PATH.exec(url.pathname);
    if (sleepAudioMatch) {
      return handleSleepAudio(request, env, url, Number(sleepAudioMatch[1]));
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return env.ASSETS.fetch(request);
    }

    const match = VERSE_PATH.exec(url.pathname);
    if (!match) {
      // Everything the export already has — chapters, books, the rest of the
      // site — is served from the assets binding untouched.
      const res = await env.ASSETS.fetch(request);
      if (res.status !== 404) return res;
      const fallback = await env.ASSETS.fetch(
        new URL("/404.html", "https://wordrhythm.app"),
      );
      return new Response(fallback.ok ? fallback.body : notFoundPage(), {
        status: 404,
        headers: { "content-type": "text/html;charset=utf-8", ...FRAME_GUARD_HEADERS },
      });
    }

    const [, slug, rawChapter, rawVerse] = match;
    const chapter = Number(rawChapter);
    const verse = Number(rawVerse);

    const index = await loadIndex(env);
    const book = index?.books.find((b) => b.slug === slug);
    if (!book || chapter < 1 || chapter > book.chapters.length) {
      return new Response(notFoundPage(), {
        status: 404,
        headers: { "content-type": "text/html;charset=utf-8", ...FRAME_GUARD_HEADERS },
      });
    }

    const verses = (await loadBook(env, slug))?.[String(chapter)];
    if (!verses) {
      return new Response(notFoundPage(), {
        status: 404,
        headers: { "content-type": "text/html;charset=utf-8", ...FRAME_GUARD_HEADERS },
      });
    }

    // A stale or hand-typed verse number should still land the reader in the
    // right chapter instead of on an error page. Origin-relative so preview and
    // workers.dev deployments stay on their own host.
    if (verse < 1 || verse > verses.length) {
      return Response.redirect(
        new URL(`/kjv/${slug}/${chapter}`, url.origin).toString(),
        302,
      );
    }

    return new Response(
      versePage({ book, chapter, verse, text: verses[verse - 1], verses }),
      {
        headers: {
          "content-type": "text/html;charset=utf-8",
          // The text never changes; the template might.
          "cache-control": "public, max-age=600, s-maxage=86400",
          ...FRAME_GUARD_HEADERS,
        },
      },
    );
  },
};
