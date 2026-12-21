import type { Metadata } from "next";
import Link from "next/link";
import SleepPlayer from "@/components/SleepPlayer";
import { attributedPlayUrl } from "@/lib/play";
import { getVersion } from "@/lib/versions";

const kjv = getVersion("kjv");

const socialTitle = "Sleep Audio — a verse read slowly, every night";
const description =
  "Tonight's Sleep Audio from Word Rhythm: KJV — one verse read aloud with soft " +
  "pacing, long pauses and peaceful background sound. Play it free in your " +
  "browser, then wind down with a bedtime story for the kids.";

export const metadata: Metadata = {
  title: "Sleep Audio",
  description,
  alternates: { canonical: "/sleep" },
  openGraph: { title: socialTitle, description, url: "/sleep" },
  twitter: { title: socialTitle, description },
};

/**
 * Sleep Audio — tonight's episode of the app's 365-night "Top365" series.
 *
 * The page plays the day-of-year episode the app would play today.
 * `data/sleep-audio.json` (rebuilt with `scripts/build-sleep-audio.py`) holds
 * each night's verse reference, text and length; the audio itself is streamed
 * by `worker/index.ts` from the private R2 bucket under `/listen/audio/sleep/`.
 */
export default function SleepPage() {
  const playUrl = attributedPlayUrl(kjv?.playUrl, "kjv", "sleep-page");

  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          Sleep Audio · KJV
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          End the day with one verse
        </h1>
        <p className="mt-4 text-lg text-muted">
          Every night has its own episode — a single verse read aloud slowly,
          with long pauses and soft background sound, so the last thing you hear
          before sleep is Scripture, not a screen.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Tonight&apos;s episode is ready below. Nothing to install, no sign-up.
        </p>
      </div>

      <SleepPlayer />

      <Link
        href="/kids-stories"
        className="mt-6 flex flex-col gap-3 rounded-2xl border border-black/5 bg-surface p-6 shadow-card transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            For the little ones
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">
            Bible Stories for Kids
          </h2>
          <p className="mt-1 text-sm text-muted">
            50 illustrated bedtime stories, read gently in about five minutes
            each.
          </p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-brand">
          Listen to the stories →
        </span>
      </Link>

      <div className="mt-14 rounded-2xl border border-black/5 bg-surface p-6 shadow-card">
        <h2 className="text-xl font-semibold tracking-tight">
          All 365 nights in the app
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Word Rhythm: KJV Bible carries the whole Sleep Audio series, plus the
          daily devotional slots and an offline library — so bedtime never needs
          a signal.
        </p>
        {playUrl && (
          <a
            href={playUrl}
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5"
          >
            Get Word Rhythm: KJV Bible on Google Play
          </a>
        )}
      </div>
    </section>
  );
}
