"use client";

import { useEffect, useMemo, useState } from "react";
import sleepAudio from "@/data/sleep-audio.json";
import { SITE_ORIGIN, isEmbeddedOnOtherSite } from "@/lib/embed";

interface Episode {
  day: number;
  reference: string;
  verse: string;
  durationSec: number;
  audio: string;
}

const EPISODES = sleepAudio.episodes as Episode[];

/**
 * Day of the year folded into 1..365, matching the app's
 * SleepAudioEntryHelper.currentDayIndex(): Dec 31 is day 365 and a leap day
 * simply borrows the next episode. Computed with UTC dates so DST never shifts
 * the result by a day.
 */
function todayIndex(now: Date): number {
  const start = Date.UTC(now.getFullYear(), 0, 0);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const dayOfYear = Math.round((today - start) / 86_400_000);
  return ((dayOfYear - 1) % 365) + 1;
}

function minutesLabel(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  return `about ${minutes} min`;
}

function NightSky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-indigo-400/15 blur-2xl" />
      <div className="absolute right-10 top-8 h-10 w-10 rounded-full bg-amber-100/80 shadow-[0_0_40px_rgba(254,243,199,0.45)]" />
    </div>
  );
}

export default function SleepPlayer() {
  const [day, setDay] = useState<number | null>(null);
  const [embeddedElsewhere, setEmbeddedElsewhere] = useState(false);

  useEffect(() => {
    setDay(todayIndex(new Date()));
  }, []);

  // Own-site visits render unchanged; only a foreign iframe gets the
  // attribution links (checked client-side so the static HTML stays clean).
  useEffect(() => {
    setEmbeddedElsewhere(isEmbeddedOnOtherSite());
  }, []);

  const episode = useMemo(
    () => (day === null ? null : EPISODES.find((e) => e.day === day) ?? null),
    [day],
  );

  return (
    <div className="relative mt-10 overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 p-6 text-white shadow-card sm:p-10">
      <NightSky />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200/80">
            {episode ? `Tonight · Day ${episode.day} of ${EPISODES.length}` : "Tonight's episode"}
          </p>
          {embeddedElsewhere && (
            <a
              href={`${SITE_ORIGIN}/sleep`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-amber-200 underline decoration-amber-200/40 underline-offset-2 hover:decoration-amber-200"
            >
              wordrhythm.app
            </a>
          )}
        </div>
        {episode ? (
          <>
            <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-amber-50 sm:text-3xl">
              {episode.reference}
            </h2>
            {embeddedElsewhere && (
              <a
                href={`${SITE_ORIGIN}/sleep`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs font-semibold text-amber-200 underline decoration-amber-200/40 underline-offset-2 hover:decoration-amber-200"
              >
                wordrhythm.app
              </a>
            )}
            <p className="mt-3 max-w-xl text-lg italic leading-relaxed text-indigo-100/90">
              &ldquo;{episode.verse}&rdquo;
            </p>
            <p className="mt-3 text-sm text-indigo-200/70">
              Read slowly with long pauses and soft background sound —{" "}
              {minutesLabel(episode.durationSec)}. Press play, set the phone
              down, and let the day end here.
            </p>
            <audio
              key={episode.audio}
              controls
              preload="metadata"
              src={episode.audio}
              className="mt-6 h-11 w-full max-w-xl"
            >
              Your browser does not support audio playback.
            </audio>
          </>
        ) : (
          <div className="mt-4 min-h-[11rem]" aria-hidden />
        )}
      </div>
    </div>
  );
}
