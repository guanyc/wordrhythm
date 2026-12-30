import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export interface PrivacyPolicy {
  /** URL slug under /privacy, e.g. "kjv" */
  slug: string;
  /** App name as written inside the policy */
  appName: string;
  /** Name shown on the Google Play listing */
  storeName: string;
  androidPackage: string;
  /**
   * Google Play URL. Omitted while an app is still pre-launch — the policy
   * still has to exist first, because Play Console asks for its URL.
   */
  playUrl?: string;
  developerName: string;
  legalEntity: string;
  contactEmail: string;
  /** Human-readable effective date shown in the page header */
  updated: string;
  /** App icon in /public, when available */
  icon?: string;
  /** Matching /versions/[slug], when the app is a Bible translation */
  versionSlug?: string;
  /** Matching standalone project page under /projects, when there is no /versions entry */
  projectUrl?: string;
  /**
   * Other apps by the same developer. They are reachable at
   * /privacy/<slug> for store listings, but stay out of the index
   * page and out of search results.
   */
  hidden?: boolean;
}

const DEVELOPER = "Guan Yongchun";
const EMAIL = "yc.guan@gmail.com";

/** Mirrors the "App And Developer Identity" block from the Hugo shortcode. */
export const privacyPolicies: PrivacyPolicy[] = [
  {
    slug: "kjv",
    appName: "Bible KJV",
    storeName: "Bible KJV",
    androidPackage: "com.gyc.ace.kjv",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.kjv",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/kjv/icon.png",
    versionSlug: "kjv",
  },
  {
    slug: "luther",
    appName: "Lutherbibel 1912",
    storeName: "Lutherbibel 1912",
    androidPackage: "com.gyc.ace.luther",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.luther",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "October 17, 2026",
    icon: "/apps/luther/icon.png",
    versionSlug: "luther",
  },
  {
    slug: "lsg",
    appName: "Louis Segond 1910",
    storeName: "Louis Segond 1910",
    androidPackage: "com.gyc.ace.lsg",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.lsg",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 27, 2026",
    icon: "/apps/lsg/icon.png",
    versionSlug: "lsg",
  },
  {
    slug: "asv",
    appName: "Bible ASV - Holy Bible",
    storeName: "Bible ASV - Holy Bible",
    androidPackage: "com.gyc.ace.asv",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.asv",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/asv/icon.png",
    versionSlug: "asv",
  },
  {
    slug: "web",
    appName: "Bible Web - World English Bible Updated",
    storeName: "Bible Web - World English Bible Updated",
    androidPackage: "com.gyc.ace.webu",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.webu",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/web/icon.png",
    versionSlug: "web",
  },
  {
    slug: "rvr",
    appName: "Biblia RVR - Reina Valera",
    storeName: "Biblia RVR - Reina Valera",
    androidPackage: "com.gyc.ace.esp",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.esp",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/rvr/icon.png",
    versionSlug: "rvr",
  },
  {
    slug: "cuv",
    appName: "CUV Bible",
    storeName: "CUV Bible",
    androidPackage: "com.gyc.ace.bible",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.bible",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/cuv/icon.png",
    versionSlug: "cuv",
  },
  {
    slug: "aa",
    appName: "Bíblia AA Almeida Atualizada",
    storeName: "Bíblia AA Almeida Atualizada",
    androidPackage: "com.guanyc.ace.almeida",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.guanyc.ace.almeida",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/aa/icon.png",
    versionSlug: "aa",
  },
  {
    slug: "yoruba",
    appName: "Yorùbá + KJV",
    storeName: "Yorùbá Bible + KJV Offline",
    androidPackage: "com.gyc.ace.yoruba",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.yoruba",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 3, 2026",
    icon: "/apps/yoruba/icon.png",
    versionSlug: "yoruba",
  },
  {
    // The app links to /privacy/igbo from SettingsFragment, and ads + opt-in
    // Firebase reporting are live in the build, so the policy covers
    // advertising ID, app activity and diagnostics.
    slug: "igbo",
    appName: "Igbo + KJV",
    storeName: "Igbo Bible + KJV Offline",
    androidPackage: "com.gyc.ace.igbo",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.igbo",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 6, 2026",
    icon: "/apps/igbo/icon.png",
    versionSlug: "igbo",
  },
  {
    // Written before the first upload, because Play Console asks for the URL
    // first; the app is on Play now, so the listing link is filled in. It
    // differs from the Igbo policy in three measured ways: the Drive
    // backup category is commented out in this build (so backup is a file on
    // the device), there is no rewarded ad, and ProManager reports every
    // purchase as already unlocked, so no Billing flow is reachable.
    //
    // SettingsFragment and ActivitySettings still point at /privacy/lsg; this
    // page is the URL they should be switched to.
    slug: "swahili",
    appName: "Word Rhythm: Swahili Bible",
    storeName: "Word Rhythm: Swahili Bible",
    androidPackage: "com.gyc.ace.swahili",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.swahili",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 8, 2026",
    icon: "/apps/swahili/icon.png",
    versionSlug: "swahili",
  },
  {
    // Written before the first upload, because Play Console asks for the URL
    // first. Measured against the build, not copied from Igbo: backup is a
    // JSON file the user exports through the system picker (ActivityCloudBackup
    // is not in the manifest and is launched from nowhere), the banner is the
    // only ad format that renders (the native and interstitial unit ids are
    // configured, but resource shrinking drops their strings from the release
    // APK), there is no billing code, and no microphone or camera permission is
    // declared at all — voice search hands the request to the device's own
    // speech recogniser.
    //
    // Live on Play since 2026-11-25; the listing resolves, so the policy
    // carries the store URL alongside the link to /versions/hausa.
    slug: "hausa",
    appName: "Littafi Mai Tsarki (Hausa)",
    storeName: "Littafi Mai Tsarki (Hausa)",
    androidPackage: "com.gyc.ace.hausa",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.hausa",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 17, 2026",
    icon: "/apps/hausa/icon.png",
    versionSlug: "hausa",
  },
  {
    slug: "take-a-break",
    appName: "Take a Break",
    storeName: "Take a Break",
    androidPackage: "com.guanyc.takeabreak",
    playUrl: "https://play.google.com/store/apps/details?id=com.guanyc.takeabreak",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    icon: "/apps/take-a-break/icon.png",
  },
  {
    slug: "sv1917-quick",
    appName: "Svenska 1917 Bible quick",
    storeName: "Svenska 1917 Bible quick",
    androidPackage: "com.gyc.ace.sv1917_quick",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.sv1917_quick",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 24, 2026",
    icon: "/apps/sv1917-quick/icon.png",
    projectUrl: "/projects/sv1917-quick",
  },
  {
    // Written before the first upload, because Play Console asks for the URL
    // first. No advertising at all (AdMob, the UMP consent form and the AD_ID
    // permission were removed); analytics and crash reporting are ON by default
    // with separate Settings switches. Backup is a user-exported JSON file.
    // The support contract uses Play Billing 8.3.0: support1 / support2 / support5
    // are non-consumable one-time purchases, each unlocking one commemorative
    // medal, with no paid benefits.
    // Pure-support policy eligibility still needs confirmation before release.
    //
    // The slug is "arabic" because the app's SettingsFragment opens
    // /privacy/arabic; the version entry and the project page reuse it.
    slug: "arabic",
    appName: "الكتاب المقدس (Arabic Bible quick)",
    storeName: "الكتاب المقدس",
    androidPackage: "com.gyc.ace.arabic_quick",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.arabic_quick",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "December 9, 2026",
    icon: "/apps/arabic/icon.png",
    projectUrl: "/projects/arabic",
  },
  {
    // Live on Play since 2026-12-30 as "성경 개역한글 - 오프라인 묵상·통독", so
    // the listing link is filled in. Measured against the build: AdMob banner
    // ads with UMP consent are live (not removed by Pro until the subscription
    // is active), Pro is a Google Play subscription (support_month /
    // support_year, plus gift-only support_pro), analytics and crash reporting
    // are on by default with independent Settings switches (initial value
    // follows the UMP choice in EEA/UK/CH), backup is a user-exported JSON file
    // through SAF, and there is no cloud sync. Daily devotionals are bundled.
    slug: "krv",
    appName: "성경",
    storeName: "성경 개역한글 - 오프라인 묵상·통독",
    androidPackage: "com.gyc.ace.krv_quick",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.gyc.ace.krv_quick",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "December 26, 2026",
    icon: "/apps/krv/icon.png",
    projectUrl: "/projects/krv",
  },
  {
    slug: "quick",
    appName: "Bible KJV Quick",
    storeName: "Bible KJV Quick",
    androidPackage: "com.gyc.ace.quick",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.quick",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    hidden: true,
  },
  {
    // Reading/study/plan tool (no devotional slots, no audio), so it is not a
    // /versions entry — same treatment as Bible KJV Quick. Store name keeps
    // "Lite" to stay apart from the Statenvertaling devotional app to come.
    slug: "svv",
    appName: "Bijbel Statenvertaling Lite",
    storeName: "Bijbel Statenvertaling Lite",
    androidPackage: "com.gyc.ace.svv",
    playUrl: "https://play.google.com/store/apps/details?id=com.gyc.ace.svv",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "October 28, 2026",
    hidden: true,
  },
  {
    slug: "hanzinova",
    appName: "HanziNova HanziWriter",
    storeName: "HanziNova: HSK Chinese Writing",
    androidPackage: "com.guanyc.hanzinova.hanziwrite",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.guanyc.hanzinova.hanziwrite",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "September 26, 2026",
    hidden: true,
  },
  {
    slug: "winfirst",
    appName: "Born to Win",
    storeName: "Born to Win: WatchList Tracker",
    androidPackage: "com.guanyc.stock.discipline",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.guanyc.stock.discipline",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 4, 2026",
    hidden: true,
  },
  {
    // Ad-supported Lite build of the same watchlist tool, published under its
    // own package. AdMob with UMP consent; the Firebase dependencies are in
    // the build but nothing initialises them, so the policy states no
    // analytics or crash reporting.
    slug: "watchlist-lite",
    appName: "WatchList Tracker Lite",
    storeName: "WatchList Tracker Lite",
    androidPackage: "com.guanyc.stock.discipline.ads",
    playUrl:
      "https://play.google.com/store/apps/details?id=com.guanyc.stock.discipline.ads",
    developerName: DEVELOPER,
    legalEntity: DEVELOPER,
    contactEmail: EMAIL,
    updated: "November 4, 2026",
    hidden: true,
  },
];

export function getPrivacy(slug: string): PrivacyPolicy | undefined {
  return privacyPolicies.find((p) => p.slug === slug);
}

/** Policies linked from /privacy — the apps hosted on this site. */
export function publicPrivacyPolicies(): PrivacyPolicy[] {
  return privacyPolicies.filter((p) => !p.hidden);
}

/**
 * Reads content/privacy/<slug>.md and converts it to HTML at build time.
 * The markdown is authored in this repo, so the output is trusted.
 */
export function renderPrivacy(slug: string): string {
  const file = path.join(process.cwd(), "content", "privacy", `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  // The page renders its own heading, so drop the leading "# Privacy Policy".
  const markdown = raw.replace(/^#\s+Privacy Policy\s*\n+/, "");
  return marked.parse(markdown, { async: false });
}
