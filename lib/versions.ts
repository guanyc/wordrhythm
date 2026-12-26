export type VersionStatus = "live" | "planned";

/**
 * Audio support, which differs per translation:
 *  - `none`  reading only (unused today — every app ships TTS)
 *  - `tts`   text-to-speech Scripture playback. Android's own engine has no
 *            `yo` or `ig` voice on most phones, so those two builds fall back
 *            to the KJV and say so; see `ttsNote`.
 *  - `sleep` TTS plus a dedicated Sleep Audio track (gentle nighttime
 *            reading and background sounds)
 *
 * Distinct from the sleep slot itself, which every app has: devotional content
 * before bed is the product baseline, Sleep Audio is a separate built-in track
 * that so far the KJV and 和合本 apps ship — do not mark another translation
 * `sleep` until its audio has actually been produced and shipped.
 *
 * Single source of truth: drives llms.txt, page copy and structured data.
 * Keep it honest — a capability listed here must be shipped in the Play build.
 */
export type AudioSupport = "none" | "tts" | "sleep";

/**
 * Every app runs the same four daily slots. The labels below are the default
 * English wording; translations localise them (CUV shows 清晨/白天/夜晚/睡前,
 * RVR shows Mañana/Día/Noche plus an Auto toggle).
 *
 * The fourth slot is a real slot, not a synonym for the third — its time
 * window starts in the evening and runs past midnight.
 */
export const DAILY_SLOTS = [
  { key: "morning", en: "Morning", window: "early morning" },
  { key: "day", en: "Day", window: "daytime" },
  { key: "evening", en: "Evening", window: "early evening" },
  { key: "sleep", en: "Sleep", window: "21:00-04:59" },
] as const;

export type DailySlotKey = (typeof DAILY_SLOTS)[number]["key"];

export interface BibleVersion {
  /** URL slug, e.g. "kjv" */
  slug: string;
  /** Short code shown on cards, e.g. "KJV" */
  code: string;
  /** Display name, e.g. "KJV Bible" */
  name: string;
  /** Word Rhythm store name, e.g. "Word Rhythm: KJV Bible" */
  listing: string;
  /** Localised brand name, e.g. 道韵 for the Chinese app. Falls back to listing. */
  brandName?: string;
  /** Tagline shown beside the brand name, in the same language. */
  tagline?: string;
  /** Title currently used on Google Play */
  storeTitle: string;
  /** Language of the translation, e.g. "English" */
  language: string;
  /**
   * BCP-47 tag for the same language, e.g. "zh-Hans".
   * `language` is the display label shown to readers; structured data and
   * hreflang need the machine-readable form, so both live here.
   */
  lang: string;
  /** One-line description for the card */
  summary: string;
  status: VersionStatus;
  /** Audio capability. Omit when the app is text-only. */
  audio?: AudioSupport;
  /**
   * Caveat shown beside `tts` when a device voice is not guaranteed. Only the
   * Yorùbá and Igbo builds need it: their engines usually ship no `yo`/`ig`
   * voice, so playback falls back to the KJV and announces that once.
   */
  ttsNote?: string;
  /** Set false for Quick/basic readers that do not ship devotional slots. */
  dailySlots?: boolean;
  /**
   * Optional replacement for the generic no-devotional-slots sentence on the
   * version page, e.g. when an app is still pre-launch and its framing should
   * not use the "focused reader" wording.
   */
  dailySlotsNote?: string;
  /** Localised label for the before-bed slot, e.g. "睡前", "Noche", "Nuit". */
  sleepSlotLabel?: string;
  /** Android package id (if published) */
  package?: string;
  /** Google Play URL (if published) */
  playUrl?: string;
  /** Optional social share image (1200x630) for this version's page. */
  ogImage?: string;
  /** App icon in /public (from the Play listing) */
  icon?: string;
  /**
   * Wide store feature graphic (1024x500) in /public, shown near the top of the
   * version page. Only set where the artwork exists — the older translations
   * only ever had an icon and screenshots.
   */
  feature?: string;
  /** Phone screenshots in /public (from the Play listing) */
  screenshots?: string[];
}

/** Builds the screenshot paths downloaded from a Play listing. */
function shots(slug: string, count = 4): string[] {
  return Array.from(
    { length: count },
    (_, i) => `/apps/${slug}/${String(i + 1).padStart(2, "0")}.jpg`,
  );
}

/**
 * Single source of truth for the version grid and /versions page.
 * Add a new translation here and it flows everywhere.
 */
export const versions: BibleVersion[] = [
  {
    slug: "kjv",
    code: "KJV",
    name: "KJV Bible",
    listing: "Word Rhythm: KJV Bible",
    storeTitle: "Word Rhythm: KJV Bible Offline",
    language: "English",
    lang: "en",
    summary:
      "Want to read the Bible anywhere — even with no signal? The complete KJV offline, with devotionals, audio and guided plans across morning, day, evening and sleep.",
    status: "live",
    audio: "sleep",
    sleepSlotLabel: "Sleep",
    package: "com.gyc.ace.kjv",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.kjv",
    icon: "/apps/kjv/icon.png",
    ogImage: "/brand/og-kjv.jpg",
    screenshots: shots("kjv"),
  },
  {
    slug: "asv",
    code: "ASV",
    name: "ASV Bible",
    listing: "Word Rhythm: ASV Bible",
    storeTitle: "Bible ASV - Holy Bible",
    language: "English",
    lang: "en",
    summary:
      "The American Standard Version — a precise, scholarly companion for steady daily reading.",
    status: "live",
    audio: "tts",
    sleepSlotLabel: "Sleep",
    package: "com.gyc.ace.asv",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.asv",
    icon: "/apps/asv/icon.png",
    screenshots: shots("asv"),
  },
  {
    slug: "web",
    code: "WEB",
    name: "WEB Bible",
    listing: "Word Rhythm: WEB Bible",
    storeTitle: "Bible Web-World English Bible",
    language: "English",
    lang: "en",
    summary:
      "The World English Bible — a modern-language public-domain text for everyday Scripture.",
    status: "live",
    audio: "tts",
    sleepSlotLabel: "Sleep",
    package: "com.gyc.ace.webu",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.webu",
    icon: "/apps/web/icon.png",
    ogImage: "/brand/og-web.jpg",
    screenshots: shots("web"),
  },
  {
    slug: "rvr",
    code: "RVR",
    name: "Biblia RVR",
    listing: "Word Rhythm: Biblia RVR",
    storeTitle: "Biblia RVR - Reina Valera",
    language: "Español",
    lang: "es",
    summary:
      "Reina-Valera para el ritmo de la vida diaria — Spanish Scripture in a calm, daily flow.",
    status: "live",
    audio: "tts",
    sleepSlotLabel: "Noche",
    package: "com.gyc.ace.esp",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.esp",
    icon: "/apps/rvr/icon.png",
    screenshots: shots("rvr"),
  },
  {
    slug: "cuv",
    code: "CUV",
    name: "和合本圣经",
    listing: "Word Rhythm: 和合本圣经",
    brandName: "道韵",
    tagline: "让神的话进入生活的节奏",
    storeTitle: "和合本圣经 - 祷告、灵修与每日读经",
    language: "中文",
    lang: "zh-Hans",
    summary:
      "和合本圣经 · 中文 —— 清晨、白天、夜晚与睡前四个时段，让经文进入日常的节奏。",
    status: "live",
    audio: "sleep",
    sleepSlotLabel: "睡前",
    package: "com.gyc.ace.bible",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.bible",
    icon: "/apps/cuv/icon.png",
    ogImage: "/brand/og-cuv.jpg",
    screenshots: shots("cuv"),
  },
  {
    slug: "aa",
    code: "AA",
    name: "Bíblia AA",
    listing: "Word Rhythm: Bíblia AA",
    storeTitle: "Bíblia AA Almeida Atualizada",
    language: "Português",
    lang: "pt-BR",
    summary:
      "Almeida Atualizada — a Bíblia em português para o ritmo da vida diária.",
    status: "live",
    audio: "tts",
    sleepSlotLabel: "Noite",
    package: "com.guanyc.ace.almeida",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.guanyc.ace.almeida",
    icon: "/apps/aa/icon.png",
    screenshots: shots("aa"),
  },
  {
    slug: "lsg",
    code: "LSG",
    name: "Bible Louis Segond 1910",
    listing: "Word Rhythm: Louis Segond 1910",
    brandName: "WordRhythm",
    tagline: "la Parole au rythme de tes journées",
    storeTitle: "Bible Louis Segond 1910",
    language: "Français",
    lang: "fr",
    summary:
      "Une Bible Louis Segond gratuite et entièrement hors ligne, pour la méditation, la lecture et la prière au rythme de tes journées.",
    status: "live",
    audio: "tts",
    sleepSlotLabel: "Nuit",
    package: "com.gyc.ace.lsg",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.lsg",
    icon: "/apps/lsg/icon.png",
    ogImage: "/brand/og-lsg.jpg",
    screenshots: shots("lsg"),
  },
  {
    slug: "luther",
    code: "LUT",
    name: "Lutherbibel 1912",
    listing: "Word Rhythm: Lutherbibel 1912",
    storeTitle: "Luther bibel 1912 offline",
    language: "Deutsch",
    lang: "de",
    summary:
      "Lutherbibel 1912 für den Rhythmus des Alltags — Gottes Wort am Morgen, eine Pause am Tag, ein Gebet am Abend.",
    status: "live",
    audio: "tts",
    sleepSlotLabel: "Nacht",
    package: "com.gyc.ace.luther",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.luther",
    icon: "/apps/luther/icon.png",
    ogImage: "/brand/og-luther.jpg",
    screenshots: shots("luther"),
  },
  {
    // Two translations in one app rather than a single-text pocket reader, so
    // the summary names both.
    slug: "yoruba",
    code: "YOR",
    name: "Yorùbá + KJV",
    listing: "Word Rhythm: Yorùbá + KJV",
    storeTitle: "Yorùbá Bible + KJV Offline",
    language: "Yorùbá & English",
    lang: "yo",
    summary:
      "The Open Yoruba Contemporary Bible and the King James Version on one screen — four display modes, red letter in both texts, fully offline.",
    status: "live",
    // Read-aloud only: the Sleep Audio track has not been produced for Yorùbá,
    // so this app must not inherit the KJV's `sleep` level.
    audio: "tts",
    ttsNote:
      "Reads aloud where the device has a Yorùbá voice — otherwise it reads the KJV and says so",
    sleepSlotLabel: "Sleep",
    package: "com.gyc.ace.yoruba",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.yoruba",
    icon: "/apps/yoruba/icon.png",
    feature: "/apps/yoruba/feature.webp",
    screenshots: shots("yoruba"),
  },
  {
    // Same two-text layout as Yorùbá, but the Igbo text covers every KJV verse
    // and its red letter comes from the translation's own speaker markers.
    // Sleep audio was removed from this build, so audio is TTS only.
    slug: "igbo",
    code: "IGB",
    name: "Igbo + KJV",
    listing: "Word Rhythm: Igbo + KJV",
    storeTitle: "Igbo Bible + KJV Offline",
    language: "Igbo & English",
    lang: "ig",
    summary:
      "The Open Igbo Contemporary Bible and the King James Version on one screen — four display modes, red letter from the Igbo text's own speaker markers, fully offline.",
    status: "live",
    audio: "tts",
    ttsNote:
      "Reads aloud where the device has an Igbo voice — otherwise it reads the KJV and says so",
    sleepSlotLabel: "Sleep",
    package: "com.gyc.ace.igbo",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.igbo",
    icon: "/apps/igbo/icon.png",
  },
  {
    // One text, not two. This build carries Neno only, so there is no second
    // column and no display-mode switch — and unlike the Yorùbá and Igbo apps
    // its interface is Kiswahili throughout, which is why the summary leads
    // with the translation rather than with a pairing.
    //
    // Live on Play since the listing went public; the package resolves to
    // "Word Rhythm: Swahili Bible". Keep the playUrl verified against the
    // store rather than the build, which is what unblocked the upload.
    slug: "swahili",
    code: "SWA",
    name: "Biblia Takatifu",
    listing: "Word Rhythm: Swahili Bible",
    storeTitle: "Word Rhythm: Swahili Bible",
    language: "Kiswahili",
    lang: "sw",
    summary:
      "The complete Neno — the Open Kiswahili Contemporary Version — with a Kiswahili interface: four daily slots, devotionals, reading plans, search and audio, all offline.",
    status: "live",
    // The sleep slot and its devotionals are there; the Sleep Audio track is
    // KJV and 和合本 only, so read-aloud is the whole audio story.
    audio: "tts",
    sleepSlotLabel: "Usiku",
    package: "com.gyc.ace.swahili",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.swahili",
    icon: "/apps/swahili/icon.png",
    feature: "/apps/swahili/feature.webp",
    ogImage: "/brand/og-swahili.jpg",
  },
  {
    // One text in one language: the Biblica Open Hausa Contemporary Bible, with
    // the interface in Hausa and English. No KJV is paired here, unlike the
    // Yorùbá and Igbo builds, so this entry must never say "+ KJV".
    //
    // Live on Play since 2026-11-25: the listing resolves to
    // "Littafi Mai Tsarki (Hausa)" and the install button is present.
    slug: "hausa",
    code: "HAU",
    name: "Littafi Mai Tsarki",
    listing: "Word Rhythm: Hausa Bible",
    storeTitle: "Littafi Mai Tsarki (Hausa)",
    language: "Hausa",
    lang: "ha",
    summary:
      "The complete Biblica Open Hausa Contemporary Bible — all 66 books offline, with a Hausa interface, four daily slots, devotionals, reading plans and search.",
    status: "live",
    // Read-aloud only: the dedicated Sleep Audio track is KJV and 和合本 only,
    // so this app must not inherit their `sleep` level.
    audio: "tts",
    sleepSlotLabel: "Bacci",
    package: "com.gyc.ace.hausa",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.hausa",
    icon: "/apps/hausa/icon.png",
    feature: "/apps/hausa/feature.png",
  },
  {
    // Quick lineage: a single-text pocket reader, not a devotional app. Keep it
    // in the versions grid so it is discoverable next to the full translations,
    // but do not claim the four daily slots it does not have. Live on Play since
    // 2026-12 — the listing resolves to "Svenska 1917 Bible quick".
    slug: "sv1917-quick",
    code: "SV1917",
    name: "Svenska 1917 Bible quick",
    listing: "Svenska 1917 Bible quick",
    storeTitle: "Svenska 1917 Bible quick",
    language: "Svenska",
    lang: "sv",
    summary:
      "A focused offline reader for the 1917 Swedish Bible — 66 books and 31,152 verses, with fast search, five-colour highlights, tags, memorization and reading plans.",
    status: "live",
    audio: "tts",
    dailySlots: false,
    package: "com.gyc.ace.sv1917_quick",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.sv1917_quick",
    icon: "/apps/sv1917-quick/icon.png",
    screenshots: shots("sv1917-quick"),
  },
  {
    // Same Quick lineage as Sv1917: a pocket reader, so no daily slots. The
    // interface is right-to-left Arabic with an English option, but the corpus
    // is Arabic only — the summary must never suggest otherwise.
    //
    // Slug is "arabic" rather than "arabic-quick" because the app links to
    // /privacy/arabic and the version page derives its policy link from the
    // slug. Live on Play since 2026-12, listed as "الكتاب المقدس".
    slug: "arabic",
    code: "SVD",
    name: "الكتاب المقدس",
    listing: "Word Rhythm: Arabic Bible",
    storeTitle: "الكتاب المقدس",
    language: "العربية",
    lang: "ar",
    summary:
      "The complete Smith–Van Dyck Arabic Bible (1865) offline — 66 books and 31,104 vocalised verses, with normalised Arabic search, five-colour highlights, tags, memorization and reading plans.",
    status: "live",
    audio: "tts",
    dailySlots: false,
    package: "com.gyc.ace.arabic_quick",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.arabic_quick",
    icon: "/apps/arabic/icon.png",
    feature: "/apps/arabic/feature.png",
    screenshots: shots("arabic"),
  },
  {
    // Pre-launch: the description and privacy policy go up first, because Play
    // Console asks for the policy URL before the first upload. Quick lineage
    // (개역한글 only, Korean interface with an English option), so it does not
    // ship devotional slots yet — but the store copy presents it as a complete
    // reader and must not call it "quick". Do not claim daily devotionals
    // until they are actually bundled and live.
    //
    // Banner advertising (AdMob) is live in the build and Pro is an optional
    // Google Play subscription, so both are covered by the privacy policy.
    slug: "krv",
    code: "KRV",
    name: "개역한글 성경",
    listing: "Word Rhythm: 개역한글 성경",
    storeTitle: "성경 - 개역한글",
    language: "한국어",
    lang: "ko",
    summary:
      "The complete Korean Revised Version (개역한글) offline — 66 books and 31,085 verses, with Korean-language search, highlights, tags, memorization, reading plans, widgets and on-device text-to-speech.",
    status: "planned",
    audio: "tts",
    dailySlots: false,
    dailySlotsNote:
      "A complete offline Bible reader — reading, search, highlights, notes, tags, memorization, reading plans and on-device text-to-speech. Daily devotional content is not part of this release yet.",
    package: "com.gyc.ace.krv_quick",
    icon: "/apps/krv/icon.png",
  },
];

export function getVersion(slug: string): BibleVersion | undefined {
  return versions.find((v) => v.slug === slug);
}

/** True when the translation ships the dedicated Sleep Audio track. */
export function hasSleepAudio(slug: string): boolean {
  return getVersion(slug)?.audio === "sleep";
}

/**
 * Human-readable audio note for cards, llms.txt and structured data.
 * `none` returns null so callers can skip the line entirely rather than
 * printing "no audio" everywhere.
 */
export function audioNote(slug: string): string | null {
  const version = getVersion(slug);
  switch (version?.audio) {
    case "sleep":
      return "Sleep Audio: gentle nighttime reading with background sounds.";
    case "tts":
      return version.ttsNote ?? "Read aloud with text-to-speech.";
    default:
      return null;
  }
}

/**
 * The before-bed slot label in this translation's own words, e.g. "睡前",
 * "Noche", "Nuit". Falls back to the English default.
 */
export function sleepSlotLabel(slug: string): string {
  return getVersion(slug)?.sleepSlotLabel ?? "Sleep";
}

/** The standalone Take a Break app (screenshots come from its Play listing). */
export const takeABreak = {
  package: "com.guanyc.takeabreak",
  playUrl:
    "https://play.google.com/store/apps/details?id=com.guanyc.takeabreak",
  icon: "/apps/take-a-break/icon.png",
  screenshots: shots("take-a-break"),
};
