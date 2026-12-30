import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { attributedPlayUrl } from "@/lib/play";
import { getVersion } from "@/lib/versions";

export const metadata: Metadata = {
  title: "개역한글 성경 — Korean Revised Version (KRV)",
  description:
    "A complete, offline Korean Bible for the public-domain 개역한글 — 66 books, 31,085 verses, Korean-language search, daily devotionals, highlights, tags, memorization, reading plans and on-device text-to-speech.",
  alternates: { canonical: "/projects/krv" },
};

const features = [
  {
    title: "The complete 개역한글, offline",
    body: "All 66 books and 31,085 verses of the Korean Revised Version (1952/1961) ship inside the app. The reading view offers adjustable font size and family, day and night themes, chapter navigation and a book / chapter / verse locator — with no signal required.",
  },
  {
    title: "Search that speaks Korean",
    body: "Full-text search runs on a prebuilt Korean index that normalises text before matching. Word, phrase and prefix search are free; advanced operators (OR, AND, NOT, NEAR, |) come with Pro. Sixty ready-made Korean topic searches — 사랑, 믿음, 소망, 은혜 and more — sit beside grouped results and search history.",
  },
  {
    title: "Highlights, notes and tags",
    body: "Five highlight colours carry a simple language: Christ and gospel, God and promise, life and growth, hope and eternity, warning and sin. A colour-vision-friendly palette and custom colours are included, alongside favourites, bookmarks, personal notes and Doctrine / Topic / Life tags stored under stable keys.",
  },
  {
    title: "Memorize at your pace",
    body: "Three memorization levels, hide-the-text review, and clear in-progress and mastered states for every verse you keep, with filters and sorting for your list.",
  },
  {
    title: "A devotional rhythm",
    body: "One verse for each slot — morning, day, evening and before bed — walks through Scripture, its meaning, a short reflection and a prayer. Pick a verse by theme, feeling or life situation, follow the seasonal meditations (New Year, Lunar New Year, Easter, Hangeul Day, Chuseok, Christmas and more), save what speaks to you and set gentle reminders.",
  },
  {
    title: "Plans, widgets and speech",
    body: "Thirty-two reading plans named in Korean — from the three-year sequential plan to M'Cheyne, daily devotional journeys, the New Testament in 100 days, Psalms, Proverbs and Acts. Reading statistics and streaks sit beside them, plus home-screen widgets, share-as-text or image, and optional on-device text-to-speech that can continue across chapters and books.",
  },
  {
    title: "Free, with an optional Pro subscription",
    body: "The complete Bible is free, supported by Google AdMob banner ads. Pro is an optional monthly or yearly subscription through Google Play that removes ads and unlocks chapter summaries and review cards (chapter 1 of every book is free; chapter review and My Library export each have a 7-day trial), advanced search operators, My Library export to CSV / Markdown / JSON / Notion, a custom share signature with control over the promotion link, and the weekly statistics card.",
  },
];

export default function KrvPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
        <Image
          src="/apps/krv/icon.png"
          alt="개역한글 성경 app icon"
          width={96}
          height={96}
          priority
          className="rounded-[22%] shadow-card"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Word Rhythm family app
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            개역한글 성경
          </h1>
          <p className="mt-2 text-lg font-medium text-brand">
            Korean Revised Version (KRV)
          </p>
          <p className="mt-4 max-w-2xl text-muted">
            A complete, offline Korean Bible built around the Korean Revised
            Version (개역한글). The whole text is on the device — 66 books and
            31,085 verses — with Korean-language search, daily devotionals and
            meditation reminders, meaningful highlights, reading plans and
            on-device text-to-speech. Korean is the default interface language;
            English is available in Settings.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-lg bg-brand-soft px-3 py-1 text-brand">
              개역한글
            </span>
            <span className="rounded-lg border border-black/10 px-3 py-1 text-muted">
              Offline
            </span>
            <span className="rounded-lg border border-black/10 px-3 py-1 text-muted">
              Text-to-speech
            </span>
            <span className="rounded-lg border border-black/10 px-3 py-1 text-muted">
              Korean interface
            </span>
          </div>
        </div>
      </div>

      <figure className="mt-12 rounded-2xl border border-black/5 bg-surface p-6 shadow-card">
        <blockquote lang="ko" className="text-xl leading-loose sm:text-2xl">
          태초에 하나님이 천지를 창조하시니라
        </blockquote>
        <figcaption className="mt-3 text-sm text-muted">
          창세기 1:1 — Genesis 1:1, 개역한글 (Korean Revised Version, 1961). The
          Korean Bible Society records that its economic copyright expired on
          December 31, 2011, so the text is in the public domain.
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

      <div className="mt-14 rounded-2xl border border-black/5 bg-surface p-6">
        <h2 className="text-xl font-semibold tracking-tight">Project details</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Android package</dt>
            <dd className="mt-1 text-muted">com.gyc.ace.krv_quick</dd>
          </div>
          <div>
            <dt className="font-semibold">Interface languages</dt>
            <dd className="mt-1 text-muted">
              한국어 (default), English — Scripture text is Korean only
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Scripture source</dt>
            <dd className="mt-1 text-muted">
              개역한글 (Korean Revised Version, 1952/1961), public domain (66
              books, 31,085 verses)
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Build</dt>
            <dd className="mt-1 text-muted">
              Java / XML · minSdk 24 · targetSdk 37
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Status</dt>
            <dd className="mt-1 text-muted">
              Available now on Google Play
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Release notes</dt>
            <dd className="mt-1 text-muted">
              Includes daily devotionals (morning, day, evening, before bed),
              seasonal meditations and 32 reading plans
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        {getVersion("krv")?.playUrl ? (
          <a
            href={attributedPlayUrl(
              getVersion("krv")?.playUrl,
              "krv",
              "project-page",
            )}
            className="inline-flex items-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5"
          >
            Get it on Google Play
          </a>
        ) : (
          <span className="inline-flex items-center rounded-xl border border-black/10 bg-surface px-5 py-3 text-sm font-semibold text-muted">
            Coming soon to Google Play
          </span>
        )}
        <Link
          href="/privacy/krv"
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
