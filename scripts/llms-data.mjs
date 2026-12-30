import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

/**
 * Facts about each translation that llms.txt states as plain text.
 *
 * This duplicates data that also lives in `lib/versions.ts` (TypeScript), which
 * build scripts cannot import. `scripts/check-data.mjs` runs on every build and
 * fails if `slug`, `audio`, `sleepLabel`, `listing` or `lang` drift apart, so
 * edit both and let the check catch a missed one.
 *
 * `audio` values must match `AudioSupport` in lib/versions.ts:
 *   "sleep" = TTS plus a dedicated Sleep Audio track — KJV and 和合本 so far
 *   "tts"   = text-to-speech playback
 *   "none"  = reading and devotionals only (no app uses this today)
 */
export const versions = [
  {
    slug: "kjv",
    name: "KJV Bible",
    listing: "Word Rhythm: KJV Bible",
    summary:
      "offline KJV with morning, day, evening and before-bed devotionals, reading plans and memorization",
    language: "English",
    lang: "en",
    audio: "sleep",
    audioNote:
      "**Sleep Audio** — gentle nighttime Scripture reading with soft pacing, plus peaceful background sounds",
    sleepLabel: "Sleep",
    package: "com.gyc.ace.kjv",
  },
  {
    slug: "asv",
    name: "ASV Bible",
    listing: "Word Rhythm: ASV Bible",
    summary:
      "scholarly American Standard Version, reading and devotionals only",
    language: "English",
    lang: "en",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Sleep",
    package: "com.gyc.ace.asv",
  },
  {
    slug: "web",
    name: "WEB Bible",
    listing: "Word Rhythm: WEB Bible",
    summary: "modern-language public-domain World English Bible",
    language: "English",
    lang: "en",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Sleep",
    package: "com.gyc.ace.webu",
  },
  {
    slug: "rvr",
    name: "Biblia RVR",
    listing: "Word Rhythm: Biblia RVR",
    summary: "Reina-Valera with four daily slots",
    language: "Español",
    lang: "es",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Noche",
    package: "com.gyc.ace.esp",
  },
  {
    slug: "cuv",
    name: "和合本圣经",
    listing: "Word Rhythm: 和合本圣经",
    summary: "和合本圣经（中文），含清晨、白天、夜晚与睡前四个时段",
    language: "中文",
    lang: "zh-Hans",
    audio: "sleep",
    audioNote: "睡前音频：轻柔的中文经文朗读与背景音",
    sleepLabel: "睡前",
    package: "com.gyc.ace.bible",
  },
  {
    slug: "aa",
    name: "Bíblia AA",
    listing: "Word Rhythm: Bíblia AA",
    summary: "Almeida Atualizada with four daily slots",
    language: "Português",
    lang: "pt-BR",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Noite",
    package: "com.guanyc.ace.almeida",
  },
  {
    slug: "lsg",
    name: "Bible Louis Segond 1910",
    listing: "Word Rhythm: Louis Segond 1910",
    summary:
      "LSG 1910 hors ligne, méditation, plans de lecture et recherche",
    language: "Français",
    lang: "fr",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Nuit",
    package: "com.gyc.ace.lsg",
  },
  {
    slug: "luther",
    name: "Lutherbibel 1912",
    listing: "Word Rhythm: Lutherbibel 1912",
    summary:
      "Lutherbibel 1912 offline: Lesen, Andacht, Innehalten und Gebet",
    language: "Deutsch",
    lang: "de",
    audio: "tts",
    audioNote: "Bibel wird vorgelesen (TTS)",
    sleepLabel: "Nacht",
    package: "com.gyc.ace.luther",
  },
  {
    slug: "yoruba",
    name: "Yorùbá + KJV",
    listing: "Word Rhythm: Yorùbá + KJV",
    summary:
      "the Open Yoruba Contemporary Bible and the KJV side by side, fully offline, with red letter in both texts",
    language: "Yorùbá & English",
    lang: "yo",
    audio: "tts",
    audioNote:
      "text-to-speech where the device has a Yorùbá voice (the Android engine usually does not, in which case it reads the KJV)",
    ttsCaveat: true,
    sleepLabel: "Sleep",
    package: "com.gyc.ace.yoruba",
  },
  {
    // Same two-text layout as Yorùbá. Sleep audio was removed from this build,
    // so audio is TTS only — keep in sync with lib/versions.ts.
    slug: "igbo",
    name: "Igbo + KJV",
    listing: "Word Rhythm: Igbo + KJV",
    summary:
      "the Open Igbo Contemporary Bible and the KJV side by side, fully offline, with red letter from the Igbo text's own speaker markers",
    language: "Igbo & English",
    lang: "ig",
    audio: "tts",
    audioNote:
      "text-to-speech where the device has an Igbo voice (the Android engine usually does not, in which case it reads the KJV)",
    ttsCaveat: true,
    sleepLabel: "Sleep",
    package: "com.gyc.ace.igbo",
  },
  {
    // One text only — Neno, with a Kiswahili interface throughout. Keep in
    // sync with lib/versions.ts.
    //
    // Live on Play, so `status` is omitted (check-data.mjs reads an absent
    // status as "live") and llms.mjs prints the store link.
    slug: "swahili",
    name: "Biblia Takatifu",
    listing: "Word Rhythm: Swahili Bible",
    summary:
      "the complete Neno (Open Kiswahili Contemporary Version) offline, with a Kiswahili interface, devotionals, reading plans and search",
    language: "Kiswahili",
    lang: "sw",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Usiku",
    package: "com.gyc.ace.swahili",
  },
  {
    // Live on Play since 2026-11-25; status omitted so llms.mjs prints the
    // store link. Keep in sync with lib/versions.ts.
    slug: "hausa",
    name: "Littafi Mai Tsarki",
    listing: "Word Rhythm: Hausa Bible",
    summary:
      "the complete Biblica Open Hausa Contemporary Bible, offline, with a Hausa interface, four daily slots, devotionals, reading plans and search",
    language: "Hausa",
    lang: "ha",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "Bacci",
    package: "com.gyc.ace.hausa",
  },
  {
    // Quick lineage: a single-text pocket reader, not a devotional app. Keep it
    // in the same data source as the version grid, but do not claim four slots.
    // Live on Play since 2026-12; status omitted so llms.mjs prints the link.
    slug: "sv1917-quick",
    name: "Svenska 1917 Bible quick",
    listing: "Svenska 1917 Bible quick",
    summary:
      "focused offline reader for the 1917 Swedish Bible, with fast search, highlights, tags, memorization and reading plans but no devotional slots",
    language: "Svenska",
    lang: "sv",
    audio: "tts",
    audioNote: "text-to-speech audio",
    noSlots: true,
    package: "com.gyc.ace.sv1917_quick",
  },
  {
    // Same Quick lineage as Sv1917: reader only, no devotional slots. Arabic is
    // the default interface language, but the Scripture text is Arabic only —
    // the summary must not imply an English or parallel text. Live on Play
    // since 2026-12; status omitted so llms.mjs prints the store link.
    slug: "arabic",
    name: "الكتاب المقدس",
    listing: "Word Rhythm: Arabic Bible",
    summary:
      "focused offline reader for the Smith–Van Dyck Arabic Bible of 1865, with diacritic-insensitive Arabic search, highlights, tags, memorization and reading plans but no devotional slots",
    language: "العربية",
    lang: "ar",
    audio: "tts",
    audioNote: "text-to-speech audio",
    noSlots: true,
    package: "com.gyc.ace.arabic_quick",
  },
  {
    // Live on Play since 2026-12-30: listing "성경 개역한글 - 오프라인 묵상·통독",
    // package com.gyc.ace.krv_quick. status is omitted so check-data.mjs reads
    // it as "live" and llms.mjs prints the store link. 개역한글 only with a
    // Korean interface; do not call it "quick" in the summary. The app ships
    // the four daily devotional slots, so noSlots is gone. Keep in sync with
    // lib/versions.ts.
    slug: "krv",
    name: "개역한글 성경",
    listing: "Word Rhythm: 개역한글 성경",
    summary:
      "the complete Korean Revised Version (개역한글) offline for 66 books and 31,085 verses, with Korean-language search, four daily devotional slots, highlights, tags, memorization and reading plans",
    language: "한국어",
    lang: "ko",
    audio: "tts",
    audioNote: "text-to-speech audio",
    sleepLabel: "잠들기 전",
    package: "com.gyc.ace.krv_quick",
  },
];

/** The four daily slots, matching `DAILY_SLOTS` in lib/versions.ts. */
export const slots = [
  { key: "morning", en: "Morning", window: "early morning" },
  { key: "day", en: "Day", window: "daytime" },
  { key: "evening", en: "Evening", window: "early evening" },
  { key: "sleep", en: "Sleep", window: "21:00-04:59" },
];

/**
 * Guides published on the site, newest first.
 *
 * The Guides index at /blog is generated from content/blog, and llms.txt has to
 * name the same set. This list used to be typed out here, so every post written
 * after it was last edited appeared on the site but not in llms.txt. Derive it
 * from the same source instead, and the two cannot disagree.
 */
export const guides = fs.existsSync(BLOG_DIR)
  ? fs
      .readdirSync(BLOG_DIR)
      .filter((file) => file.endsWith(".md"))
      .map((file) => {
        const slug = file.slice(0, -3);
        const { data } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
        // gray-matter turns an unquoted `date:` into a Date, so normalise to ISO
        // the way lib/blog.ts does — sorting on `Fri Oct 24 ...` orders by weekday.
        const rawDate = data.date;
        return {
          slug,
          title: String(data.title ?? slug),
          date: rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : String(rawDate ?? ""),
          draft: data.draft === true,
        };
      })
      .filter((post) => !post.draft)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(({ slug, title }) => ({ slug, title }))
  : [];
