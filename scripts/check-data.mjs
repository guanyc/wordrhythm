/**
 * Guards against scripts/llms-data.mjs drifting away from lib/versions.ts.
 *
 * The two files hold the same facts in different languages (ESM data vs
 * TypeScript). Nothing stops them from diverging except this check, so run it
 * after touching either one:
 *
 *   node scripts/check-data.mjs
 */
import fs from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { versions as llmsVersions, slots, guides } from "./llms-data.mjs";

const root = path.join(process.cwd(), "lib", "versions.ts");
const src = await readFile(root, "utf8");

/** Pulls `slug: "x", ... audio: "y"` records out of the TS source. */
function parseTs() {
  const out = [];
  for (const block of src.split(/\n  \{\n/).slice(1)) {
    const slug = block.match(/slug:\s*"([^"]+)"/)?.[1];
    const audio = block.match(/audio:\s*"([^"]+)"/)?.[1] ?? "none";
    const sleepSlotLabel = block.match(/sleepSlotLabel:\s*"([^"]+)"/)?.[1];
    const listing = block.match(/listing:\s*"([^"]+)"/)?.[1];
    const lang = block.match(/\blang:\s*"([^"]+)"/)?.[1];
    const status = block.match(/status:\s*"([^"]+)"/)?.[1] ?? "live";
    if (slug) out.push({ slug, audio, sleepSlotLabel, listing, lang, status });
  }
  return out;
}

const problems = [];

const tsVersions = parseTs();
if (tsVersions.length !== llmsVersions.length) {
  problems.push(
    `translation count differs: versions.ts ${tsVersions.length}, llms-data.mjs ${llmsVersions.length}`,
  );
}

const bySlug = new Map(tsVersions.map((v) => [v.slug, v]));
for (const v of llmsVersions) {
  const ts = bySlug.get(v.slug);
  if (!ts) {
    problems.push(`${v.slug}: missing from lib/versions.ts`);
    continue;
  }
  if (ts.audio !== v.audio) {
    problems.push(
      `${v.slug}: audio differs — versions.ts "${ts.audio}", llms-data.mjs "${v.audio}"`,
    );
  }
  if (ts.sleepSlotLabel !== v.sleepLabel) {
    problems.push(
      `${v.slug}: sleep label differs — versions.ts "${ts.sleepSlotLabel}", llms-data.mjs "${v.sleepLabel}"`,
    );
  }
  if (ts.listing !== v.listing) {
    problems.push(
      `${v.slug}: listing differs — versions.ts "${ts.listing}", llms-data.mjs "${v.listing}"`,
    );
  }
  if (ts.lang !== v.lang) {
    problems.push(
      `${v.slug}: lang differs — versions.ts "${ts.lang}", llms-data.mjs "${v.lang}"`,
    );
  }
  // A planned app has no store page. If the two disagree, llms.txt either
  // links to a 404 or hides a live app behind "coming soon".
  const llmsStatus = v.status ?? "live";
  if (ts.status !== llmsStatus) {
    problems.push(
      `${v.slug}: status differs — versions.ts "${ts.status}", llms-data.mjs "${llmsStatus}"`,
    );
  }
}
for (const ts of tsVersions) {
  if (!llmsVersions.some((v) => v.slug === ts.slug)) {
    problems.push(`${ts.slug}: missing from scripts/llms-data.mjs`);
  }
}

// Slot count must match DAILY_SLOTS.
const tsSlotCount = (src.match(/key:\s*"(morning|day|evening|sleep)"/g) ?? []).length;
if (tsSlotCount !== slots.length) {
  problems.push(
    `slot count differs: DAILY_SLOTS ${tsSlotCount}, llms-data.mjs ${slots.length}`,
  );
}

// Every guide must carry the fields search and retrieval depend on.
// A post whose frontmatter is missing entirely still builds — title falls back
// to the slug, date falls back to "today", which makes the sitemap look like it
// changed on every build. That failure is invisible, so assert on it here.
const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const { readdir } = await import("node:fs/promises");
const postFiles = (await readdir(BLOG_DIR)).filter((f) => f.endsWith(".md"));
for (const file of postFiles) {
  const slug = file.slice(0, -3);
  const body = await readFile(path.join(BLOG_DIR, file), "utf8");
  if (!body.startsWith("---")) {
    problems.push(`${slug}: no frontmatter — title/description/date fall back to defaults`);
    continue;
  }
  const fm = body.slice(3, body.indexOf("\n---", 3));
  for (const field of ["title", "description", "answer"]) {
    const value = fm.match(new RegExp(`^${field}:\\s*(.+)$`, "m"))?.[1]?.trim();
    if (!value || value === '""' || value === "''") {
      problems.push(`${slug}: frontmatter is missing ${field}`);
    }
  }
  if (!/^date:\s*\d{4}-\d{2}-\d{2}/m.test(fm)) {
    problems.push(`${slug}: frontmatter has no real date (sitemap lastmod would drift)`);
  }
}
// llms.txt derives its Guides list from content/blog, so the list can only go
// wrong by breaking the derivation itself (wrong cwd, a frontmatter title that
// does not parse). Both fail quietly in the shipped file, so assert them here.
if (!guides.length) {
  problems.push("llms-data.mjs: derived guides list is empty — check content/blog");
}
for (const g of guides) {
  if (!g.title || g.title === g.slug) {
    problems.push(`${g.slug}: listed in llms.txt with no usable title`);
  }
}

// KJV glossary. The upstream file is shared with the Android app, so it can
// change without a commit here — these assertions catch the two ways that
// silently breaks the word pages:
//   a duplicate headword (two entries collide on one slug, one page wins and
//     the other is unreachable) and a missing quote or reference (the page
//   renders a definition with no example, which is the whole point).
const WORDS = path.join(process.cwd(), "data", "kjv-words.json");
const glossary = JSON.parse(await readFile(WORDS, "utf8"));
const slugs = new Map();
for (const entry of glossary) {
  for (const field of ["word", "modern", "definition", "quote"]) {
    if (!String(entry[field] ?? "").trim()) {
      problems.push(`kjv-words: "${entry.word}" is missing ${field}`);
    }
  }
  if (!entry.reference) {
    problems.push(`kjv-words: "${entry.word}" has no verse reference`);
  }
  const slug = entry.word.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (slugs.has(slug)) {
    problems.push(`kjv-words: slug "${slug}" is claimed by both "${slugs.get(slug)}" and "${entry.word}"`);
  }
  slugs.set(slug, entry.word);

  // The glossary feeds an English-only site. The shared source carries a few
  // Chinese glosses; IPA and "≈" are legitimate, so match Han only.
  for (const field of ["modern", "definition"]) {
    if (/[㐀-䶿一-鿿]/.test(entry[field] ?? "")) {
      problems.push(`kjv-words: "${entry.word}" ${field} contains Chinese`);
    }
  }
  if (!String(entry.phonetic ?? "").trim()) {
    problems.push(`kjv-words: "${entry.word}" is missing phonetic`);
  }

  // Definitions use "1) ... 2) ..." inline lists and some entries contain
  // "(120)", so raw bracket counting produces false positives. Only flag a "("
  // that is never closed anywhere in the string — an actual truncation.
  for (const [label, text] of [
    ["modern", entry.modern],
    ["definition", entry.definition],
  ]) {
    let depth = 0;
    for (const ch of text ?? "") {
      if (ch === "(") depth += 1;
      else if (ch === ")") depth = Math.max(0, depth - 1);
    }
    if (depth > 0) {
      problems.push(
        `kjv-words: "${entry.word}" ${label} has an unclosed parenthesis`,
      );
    }
  }
}

// Bible verses by feeling. Same reason as the glossary: two pages carrying the
// same verses is duplicate content, and a page with no verses is useless.
const EMOTIONS = path.join(process.cwd(), "data", "take-a-break.json");
const CURATED_DIR = path.join(process.cwd(), "data", "curated", "emotions");
const emotionPages = JSON.parse(await readFile(EMOTIONS, "utf8"));

/**
 * Does the curated file for `slug` carry the longer devotional for `reference`?
 *
 * take-a-break.json only holds the compact lines, so a passage whose compact
 * row is empty upstream has to be judged by its curated entry instead. Read
 * lazily and cached: this only matters for the rare gap.
 */
const curatedCache = new Map();
function hasFullDevotional(slug, reference) {
  if (!curatedCache.has(slug)) {
    const file = path.join(CURATED_DIR, `${slug}.json`);
    const parsed = fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8"))
      : { verses: [] };
    curatedCache.set(
      slug,
      new Map(parsed.verses.map((v) => [v.reference, v])),
    );
  }
  const verse = curatedCache.get(slug).get(reference);
  return Boolean(
    verse && String(verse.meaning ?? "").trim() && String(verse.reflection ?? "").trim(),
  );
}
const emotionSlugs = new Map();
const emotionTitles = new Set();
for (const page of emotionPages) {
  for (const field of ["slug", "title", "subtitle"]) {
    if (!String(page[field] ?? "").trim()) {
      problems.push(`bible-verses: "${page.slug}" is missing ${field}`);
    }
  }
  if (!Array.isArray(page.emotions) || page.emotions.length === 0) {
    problems.push(`bible-verses: "${page.slug}" lists no emotions`);
  }
  for (const e of page.emotions ?? []) {
    if (!String(e.label ?? "").trim()) {
      problems.push(`bible-verses: "${page.slug}" has an emotion with no label`);
    }
    // The site is English-only. The source database carries Chinese labels for
    // the app, and one slipping through would be visible on the page.
    if (/[^\x00-\x7F]/.test(e.label ?? "")) {
      problems.push(`bible-verses: "${page.slug}" emotion label "${e.label}" is not English`);
    }
  }
  if (!Array.isArray(page.verses) || page.verses.length < 10) {
    problems.push(
      `bible-verses: "${page.slug}" has ${page.verses?.length ?? 0} verses, expected 10`,
    );
  }
  // Take a Break pairs every passage with a compact reflection and prayer. The
  // build script only picks verses that have both — with one allowed exception:
  // a passage whose compact row is empty in the app's database can still be
  // listed if the longer devotional exists. Isaiah 26:3 is the case that forced
  // this, and it is the verse /peace leads with. VerseList hides the empty
  // Short panel, so the entry reads as verse + meaning + reflection + prayer.
  // A passage with neither depth would render as a bare verse, so that still
  // fails.
  for (const v of page.verses ?? []) {
    for (const field of ["insight", "prayer"]) {
      if (!String(v[field] ?? "").trim() && !hasFullDevotional(page.slug, v.reference)) {
        problems.push(
          `bible-verses: "${page.slug}" ${v.reference} has no ${field} and no full devotional`,
        );
      }
    }
  }
  // Ten passages drawn from one book is what the per-book cap exists to
  // prevent; four means the cap silently stopped applying.
  const perBook = new Map();
  for (const v of page.verses ?? []) {
    // Strip the chapter:verse tail, keeping any leading number in the name
    // ("1 Kings" is one book, not "1").
    const book = String(v.reference ?? "").replace(/ \d+:\d+$/, "");
    perBook.set(book, (perBook.get(book) ?? 0) + 1);
  }
  const worst = [...perBook.entries()].sort((a, b) => b[1] - a[1])[0];
  if (worst && worst[1] > 3) {
    problems.push(
      `bible-verses: "${page.slug}" draws ${worst[1]} passages from ${worst[0]}, cap is 3`,
    );
  }
  if (perBook.size < 4) {
    problems.push(
      `bible-verses: "${page.slug}" draws from only ${perBook.size} book(s): ${[...perBook.keys()].join(", ")}`,
    );
  }
  for (const v of page.verses ?? []) {
    // "<book> <chapter>:<verse>". The book may carry a leading digit
    // ("1 Kings") and one is three words long ("Song of Solomon"), so match on
    // the chapter:verse tail plus a non-empty name rather than an enumeration.
    // A reference that is only a number means the book lookup failed upstream.
    if (!/^.+ \d+:\d+$/.test(String(v.reference ?? ""))) {
      problems.push(`bible-verses: "${page.slug}" has a malformed reference "${v.reference}"`);
      break;
    }
  }
  if (emotionSlugs.has(page.slug)) {
    problems.push(`bible-verses: duplicate slug "${page.slug}"`);
  }
  emotionSlugs.set(page.slug, true);
  if (emotionTitles.has(page.title)) {
    problems.push(`bible-verses: duplicate title "${page.title}"`);
  }
  emotionTitles.add(page.title);
}

// The feelings named on the KJV version page and in llms.txt. The list lives in
// lib/emotions.ts because it is read by both the page and scripts/llms.mjs —
// duplicating it here is how "grief" and "restless" ended up being skipped
// without complaint. Every slug must resolve to a real page, or the page and
// llms.txt both quietly lose that entry.
const emotionsSrc = await readFile(
  path.join(process.cwd(), "lib", "emotions.ts"),
  "utf8",
);
const featuredSlugs = [
  ...(emotionsSrc.match(/const FEATURED_FEELINGS = \[([\s\S]*?)\]/)?.[1] ?? "").matchAll(
    /"([a-z-]+)"/g,
  ),
].map((m) => m[1]);

if (featuredSlugs.length === 0) {
  problems.push("emotions.ts: FEATURED_FEELINGS could not be read");
}
for (const slug of featuredSlugs) {
  if (!emotionSlugs.has(slug)) {
    problems.push(
      `emotions.ts: FEATURED_FEELINGS lists "${slug}", which has no page`,
    );
  }
}

// KJV chapter outlines — the summary and verse-range segments each chapter page
// introduces itself with. The upstream pipeline only checked "segments run 1..N"
// against the verse count it had been told, so a range that overshoots the real
// chapter passes there and renders as an outline entry pointing past the last
// verse here. books.json is the ground truth; re-check the coverage rule
// against it instead of trusting the generator.
const OUTLINES = path.join(process.cwd(), "data", "kjv-outlines.json");
const KJV_INDEX = path.join(process.cwd(), "public", "kjv-data", "books.json");
const outlines = JSON.parse(await readFile(OUTLINES, "utf8")).chapters;
const kjvIndex = JSON.parse(await readFile(KJV_INDEX, "utf8"));
const SEGMENT_KINDS = new Set([
  "scene",
  "story",
  "topic",
  "turn",
  "list",
  "song",
  "speech",
  "other",
]);

let outlineCount = 0;
let segmentCount = 0;
for (const book of kjvIndex.books) {
  const bookOutlines = outlines[book.slug] ?? {};
  for (const [index, verses] of book.chapters.entries()) {
    const chapter = String(index + 1);
    const reference = `${book.name} ${chapter}`;
    const outline = bookOutlines[chapter];
    if (!outline) {
      problems.push(`kjv-outlines: ${reference} has no summary`);
      continue;
    }
    outlineCount += 1;
    const summary = String(outline.summary ?? "").trim();
    if (!summary) {
      problems.push(`kjv-outlines: ${reference} has an empty summary`);
    }
    if (/[㐀-䶿一-鿿]/.test(summary)) {
      problems.push(`kjv-outlines: ${reference} summary contains Chinese`);
    }

    const segments = outline.segments ?? [];
    segmentCount += segments.length;
    // A single-part outline restates the summary as one heading.
    if (segments.length === 1) {
      problems.push(`kjv-outlines: ${reference} keeps a one-part outline`);
    }
    let expectNext = 1;
    for (const segment of segments) {
      if (!SEGMENT_KINDS.has(segment.kind)) {
        problems.push(
          `kjv-outlines: ${reference} segment kind "${segment.kind}" is outside the enum`,
        );
      }
      if (!String(segment.title ?? "").trim() || !String(segment.gist ?? "").trim()) {
        problems.push(
          `kjv-outlines: ${reference} segment ${segment.start}-${segment.end} is missing a title or gist`,
        );
      }
      if (
        segment.start !== expectNext ||
        segment.end < segment.start ||
        segment.end > verses
      ) {
        problems.push(
          `kjv-outlines: ${reference} segment ${segment.start}-${segment.end} does not follow on from verse ${expectNext} of ${verses}`,
        );
        break;
      }
      expectNext = segment.end + 1;
    }
    if (segments.length > 0 && expectNext !== verses + 1) {
      problems.push(
        `kjv-outlines: ${reference} segments stop at verse ${expectNext - 1} of ${verses}`,
      );
    }
  }
}
if (outlineCount !== kjvIndex.totalChapters) {
  problems.push(
    `kjv-outlines: ${outlineCount} chapters covered, books.json says ${kjvIndex.totalChapters}`,
  );
}
for (const slug of Object.keys(outlines)) {
  if (!kjvIndex.books.some((b) => b.slug === slug)) {
    problems.push(`kjv-outlines: "${slug}" is not a KJV book slug`);
  }
}

// Bible Stories for Kids: data/kids-stories.json is generated by
// scripts/build-kids-stories.py and read by /kids-stories; worker/index.ts
// streams the matching R2 keys. These three have to agree or the page lists a
// story whose audio 404s (or the Worker serves a day the page does not know).
const KIDS = path.join(process.cwd(), "data", "kids-stories.json");
const KIDS_THUMBS = path.join(process.cwd(), "public", "kids-stories");
const KIDS_WORKER = path.join(process.cwd(), "worker", "index.ts");
const kids = JSON.parse(await readFile(KIDS, "utf8"));
const workerSrc = await readFile(KIDS_WORKER, "utf8");
const workerStoryCount = Number(
  workerSrc.match(/const KIDS_STORY_COUNT = (\d+);/)?.[1] ?? NaN,
);
const workerAudioVersion = Number(
  workerSrc.match(/const KIDS_STORIES_AUDIO_VERSION = (\d+);/)?.[1] ?? NaN,
);
const kidStories = kids.stories ?? [];
if (kidStories.length !== 50) {
  problems.push(`kids-stories: ${kidStories.length} stories, expected 50`);
}
if (workerStoryCount !== kidStories.length) {
  problems.push(
    `kids-stories: ${kidStories.length} stories in data, worker KIDS_STORY_COUNT is ${workerStoryCount}`,
  );
}
if (workerAudioVersion !== kids.audioVersion) {
  problems.push(
    `kids-stories: data audioVersion ${kids.audioVersion}, worker expects ${workerAudioVersion}`,
  );
}
for (const testament of ["OT", "NT"]) {
  const count = kidStories.filter((s) => s.testament === testament).length;
  if (count !== 25) {
    problems.push(`kids-stories: ${count} ${testament} stories, expected 25`);
  }
}
const kidDays = kidStories.map((s) => s.day).sort((a, b) => a - b);
for (let i = 0; i < kidStories.length; i++) {
  if (kidDays[i] !== i + 1) {
    problems.push(`kids-stories: story days are not 1..${kidStories.length}`);
    break;
  }
}
for (const s of kidStories) {
  const day = String(s.day).padStart(2, "0");
  if (s.audio !== `/listen/audio/kids/day${day}.m4a`) {
    problems.push(`kids-stories: day ${s.day} audio path is "${s.audio}"`);
  }
  if (s.thumb !== `/kids-stories/day${day}.webp`) {
    problems.push(`kids-stories: day ${s.day} thumb path is "${s.thumb}"`);
  } else if (!fs.existsSync(path.join(KIDS_THUMBS, `day${day}.webp`))) {
    problems.push(`kids-stories: day ${s.day} thumbnail file is missing`);
  }
  // The dialog's carousel crossfades these 5 plates by startSec, so they must
  // be in order, start at 0, and all fall before the audio ends.
  const plates = Array.isArray(s.plates) ? s.plates : [];
  if (plates.length !== 5) {
    problems.push(`kids-stories: day ${s.day} has ${plates.length} plates, expected 5`);
  } else {
    const names = ["00_cover", "01", "02", "03", "04"];
    if (plates[0].startSec !== 0) {
      problems.push(`kids-stories: day ${s.day} first plate starts at ${plates[0].startSec}`);
    }
    for (let i = 0; i < plates.length; i++) {
      const expected =
        `https://cards.andbible.com/media/v1/kids_stories/en/day${day}/${names[i]}.webp`;
      if (plates[i].url !== expected) {
        problems.push(`kids-stories: day ${s.day} plate ${i} URL is "${plates[i].url}"`);
      }
      if (i > 0 && !(plates[i].startSec > plates[i - 1].startSec)) {
        problems.push(
          `kids-stories: day ${s.day} plate startSec not strictly increasing at ${i}`,
        );
      }
    }
    if (!(plates[plates.length - 1].startSec < s.durationSec)) {
      problems.push(
        `kids-stories: day ${s.day} last plate starts at ${plates[plates.length - 1].startSec}, after duration ${s.durationSec}`,
      );
    }
  }
  if (!(s.durationSec >= 60 && s.durationSec <= 600)) {
    problems.push(`kids-stories: day ${s.day} durationSec ${s.durationSec} out of range`);
  }
  if (!s.title || !s.scripture || !s.theme) {
    problems.push(`kids-stories: day ${s.day} is missing title/scripture/theme`);
  }
  // Captions are optional (only some stories ship them). When present they must be
  // ordered, non-empty, and stay within the narration so the overlay never lags the audio.
  if (Array.isArray(s.captions) && s.captions.length > 0) {
    for (let i = 0; i < s.captions.length; i++) {
      const cap = s.captions[i];
      if (!cap.text) {
        problems.push(`kids-stories: day ${s.day} caption ${i} has empty text`);
      }
      if (!(cap.endSec >= cap.startSec)) {
        problems.push(`kids-stories: day ${s.day} caption ${i} endSec before startSec`);
      }
      if (i > 0 && !(cap.startSec >= s.captions[i - 1].startSec)) {
        problems.push(`kids-stories: day ${s.day} caption startSec not increasing at ${i}`);
      }
    }
    if (s.captions[0].startSec < 0) {
      problems.push(`kids-stories: day ${s.day} first caption starts before 0`);
    }
    if (!(s.captions[s.captions.length - 1].endSec <= s.durationSec + 1)) {
      problems.push(
        `kids-stories: day ${s.day} last caption ends after the audio duration`,
      );
    }
  }
}

// Sleep Audio: data/sleep-audio.json is generated by scripts/build-sleep-audio.py
// and read by /sleep; worker/index.ts streams the matching Top365 R2 keys. The
// episode count and voice version must match on both sides.
const SLEEP = path.join(process.cwd(), "data", "sleep-audio.json");
const sleep = JSON.parse(await readFile(SLEEP, "utf8"));
const workerSleepCount = Number(
  workerSrc.match(/const SLEEP_AUDIO_EPISODE_COUNT = (\d+);/)?.[1] ?? NaN,
);
const workerSleepVoice = Number(
  workerSrc.match(/const SLEEP_AUDIO_VOICE_VERSION = (\d+);/)?.[1] ?? NaN,
);
const sleepEpisodes = sleep.episodes ?? [];
if (sleepEpisodes.length !== 365) {
  problems.push(`sleep-audio: ${sleepEpisodes.length} episodes, expected 365`);
}
if (workerSleepCount !== sleepEpisodes.length) {
  problems.push(
    `sleep-audio: ${sleepEpisodes.length} episodes in data, worker SLEEP_AUDIO_EPISODE_COUNT is ${workerSleepCount}`,
  );
}
if (workerSleepVoice !== sleep.voiceVersion) {
  problems.push(
    `sleep-audio: data voiceVersion ${sleep.voiceVersion}, worker expects ${workerSleepVoice}`,
  );
}
const sleepDays = sleepEpisodes.map((e) => e.day).sort((a, b) => a - b);
for (let i = 0; i < sleepEpisodes.length; i++) {
  if (sleepDays[i] !== i + 1) {
    problems.push(`sleep-audio: episode days are not 1..${sleepEpisodes.length}`);
    break;
  }
}
for (const e of sleepEpisodes) {
  if (!Number.isInteger(e.day) || e.day < 1 || e.day > 365) {
    problems.push(`sleep-audio: day ${e.day} out of range`);
    continue;
  }
  const day = String(e.day).padStart(3, "0");
  if (e.audio !== `/listen/audio/sleep/day${day}.m4a`) {
    problems.push(`sleep-audio: day ${e.day} audio path is "${e.audio}"`);
  }
  if (!e.reference || !e.verse) {
    problems.push(`sleep-audio: day ${e.day} is missing reference/verse`);
  }
  if (!(e.durationSec >= 60 && e.durationSec <= 3600)) {
    problems.push(`sleep-audio: day ${e.day} durationSec ${e.durationSec} out of range`);
  }
}

if (problems.length > 0) {
  console.error("data sources are out of sync:\n" + problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}

console.log(
  `data in sync: ${llmsVersions.length} translations, ${slots.length} slots, ` +
    `${postFiles.length} guides, ${glossary.length} KJV words, ` +
    `${emotionPages.length} verse collections, ` +
    `${outlineCount} chapter outlines (${segmentCount} segments), ` +
    `${kidStories.length} kids stories, ${sleepEpisodes.length} sleep episodes`,
);