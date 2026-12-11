import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { attributedPlayUrl } from "@/lib/play";
import { getVersion } from "@/lib/versions";

export const metadata: Metadata = {
  title: "الكتاب المقدس — Arabic Bible quick",
  description:
    "A fast, offline reader for the public-domain Smith–Van Dyck Arabic Bible (1865) — 66 books, 31,104 vocalised verses, with diacritic-insensitive Arabic search, highlights, tags, memorization and reading plans.",
  alternates: { canonical: "/projects/arabic" },
};

const features = [
  {
    title: "Arabic set as Arabic",
    body: "The full text ships vocalised and right-to-left: harakat, alef wasla and Arabic punctuation stay on the page instead of being flattened into a search index. Two faces come with the app — Amiri for Scripture and IBM Plex Sans Arabic — both carrying the whole SVD corpus, so the page looks the same on every phone.",
  },
  {
    title: "Search that ignores diacritics",
    body: "Type الله and you get the verses, whether the printed page carries ٱللهُ or الله. Phrase, prefix and exclusion operators still work, and results group by book.",
  },
  {
    title: "Find a verse fast",
    body: "Book / chapter / verse locator, sixty topic presets in Arabic, search history and a Continue Reading tile that opens the last chapter immediately.",
  },
  {
    title: "Highlights with meaning",
    body: "Five colours carry a simple language: Christ and gospel, God and promise, life and growth, hope and eternity, warning and sin.",
  },
  {
    title: "Tags the backup can trust",
    body: "Topic, Doctrine and Life tags are stored under stable English keys with Arabic display names, so notes and tags survive a language switch and a restore.",
  },
  {
    title: "Memorize at your pace",
    body: "Step-by-step review with the text hidden, and a plain in-progress / mastered state for every verse you keep — alongside bookmarks, favourites and notes.",
  },
];

const shots = [
  { src: "/apps/arabic/01.jpg", alt: "Arabic reading view with vocalised text" },
  { src: "/apps/arabic/02.jpg", alt: "Font family picker with Amiri and IBM Plex Sans Arabic" },
  { src: "/apps/arabic/03.jpg", alt: "Arabic topic presets on the search screen" },
  { src: "/apps/arabic/04.jpg", alt: "Grouped search results in Arabic" },
  {
    src: "/apps/arabic/05.jpg",
    alt: "Five-colour highlight dialog, each colour labelled with what it marks",
  },
  { src: "/apps/arabic/06.jpg", alt: "A day from an activated reading plan" },
];

export default function ArabicQuickPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
        <Image
          src="/apps/arabic/icon.png"
          alt="Arabic Bible quick app icon"
          width={96}
          height={96}
          priority
          className="rounded-[22%] shadow-card"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Word Rhythm family app
          </p>
          <h1
            lang="ar"
            dir="rtl"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            الكتاب المقدس
          </h1>
          <p className="mt-2 text-lg font-medium text-brand">Arabic Bible quick</p>
          <p className="mt-4 max-w-2xl text-muted">
            A focused, offline reader for the Smith–Van Dyck Arabic Bible of
            1865 — the edition Arabic readers know simply as SVD. The complete
            text is on the device: 66 books and 31,104 verses, in a
            right-to-left interface with fast search, meaningful highlights and
            a calm reading experience. Arabic is the default interface
            language; English is available in Settings.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-lg bg-brand-soft px-3 py-1 text-brand">
              SVD 1865
            </span>
            <span className="rounded-lg border border-black/10 px-3 py-1 text-muted">
              Offline
            </span>
            <span className="rounded-lg border border-black/10 px-3 py-1 text-muted">
              Text-to-speech
            </span>
            <span className="rounded-lg border border-black/10 px-3 py-1 text-muted">
              Quick reader
            </span>
          </div>
        </div>
      </div>

      <figure className="mt-12 rounded-2xl border border-black/5 bg-surface p-6 shadow-card">
        <blockquote
          lang="ar"
          dir="rtl"
          className="text-xl leading-loose sm:text-2xl"
        >
          فِي ٱلْبَدْءِ خَلَقَ ٱللهُ ٱلسَّمَاوَاتِ وَٱلْأَرْضَ.
        </blockquote>
        <figcaption className="mt-3 text-sm text-muted">
          التكوين ١:١ — Genesis 1:1, Smith–Van Dyck 1865. The vowels are part of
          the text, not an overlay.
        </figcaption>
      </figure>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">What it does</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-black/5 bg-surface p-6 shadow-card"
            >
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Screenshots</h2>
        <p className="mt-2 text-sm text-muted">
          Real screens, taken on a phone — no mockups.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {shots.map((shot) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={360}
              height={800}
              className="rounded-xl border border-black/5 shadow-card"
            />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">
          Reading plans and speech
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Nineteen plans ship with the app, each named in Arabic: the three-year
          sequential plan, chronological and canonical one-year plans, M&apos;Cheyne,
          the New Testament in 100 days, Proverbs, Psalms, the Gospels, and the
          short topical plans for faith, hope, love, grace, the kingdom and the
          Holy Spirit. Reading statistics sit beside them, and text-to-speech
          reads the Arabic text aloud through whatever voice the device provides.
        </p>
      </div>

      <div className="mt-14 rounded-2xl border border-black/5 bg-surface p-6">
        <h2 className="text-xl font-semibold tracking-tight">Project details</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Android package</dt>
            <dd className="mt-1 text-muted">com.gyc.ace.arabic_quick</dd>
          </div>
          <div>
            <dt className="font-semibold">Interface languages</dt>
            <dd className="mt-1 text-muted">
              العربية (default), English — Scripture text is Arabic only
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Scripture source</dt>
            <dd className="mt-1 text-muted">
              Smith–Van Dyck Arabic Bible, 1865, public domain (66 books,
              31,104 verses)
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Build</dt>
            <dd className="mt-1 text-muted">
              Java / XML · minSdk 26 · targetSdk 37
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={attributedPlayUrl(
            getVersion("arabic")?.playUrl,
            "arabic",
            "project-page",
          )}
          className="inline-flex items-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5"
        >
          Get it on Google Play
        </a>
        <Link
          href="/privacy/arabic"
          className="text-sm font-semibold text-brand hover:underline"
        >
          Privacy policy
        </Link>
        <Link
          href="/versions"
          className="text-sm font-semibold text-brand hover:underline"
        >
          See the other Word Rhythm apps →
        </Link>
      </div>
    </section>
  );
}
