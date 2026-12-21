"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import storiesData from "@/data/kids-stories.json";

interface Story {
  day: number;
  slug: string;
  title: string;
  testament: "OT" | "NT";
  scripture: string;
  reference: string;
  theme: string;
  ageBand: string;
  durationSec: number;
  thumb: string;
  cover: string;
  audio: string;
}

const STORIES = storiesData.stories as Story[];

function formatDuration(totalSec: number): string {
  const minutes = Math.floor(totalSec / 60);
  const seconds = totalSec % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M6 4.2v11.6a.6.6 0 0 0 .92.5l9.2-5.8a.6.6 0 0 0 0-1l-9.2-5.8a.6.6 0 0 0-.92.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <rect x="5" y="4" width="3.6" height="12" rx="1" />
      <rect x="11.4" y="4" width="3.6" height="12" rx="1" />
    </svg>
  );
}

/**
 * The /kids-stories grid + one shared bottom audio bar.
 *
 * One `<audio controls>` element plays whichever story was tapped, so the page
 * only ever holds one player (and one stream request) instead of 50. Audio is
 * requested on demand from `/listen/audio/kids/dayNN.m4a`, which the Worker
 * streams out of R2 — see worker/index.ts.
 *
 * `/kids-stories#story-12` selects story 12 on load and the address bar
 * follows each pick, so a single story can be linked or shared.
 */
export default function KidsStoriesPlayer() {
  const [testament, setTestament] = useState<"OT" | "NT">("OT");
  const [active, setActive] = useState<Story | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const showStory = useCallback((story: Story) => {
    setTestament(story.testament);
    setActive(story);
    const audio = audioRef.current;
    if (!audio) return;
    const absolute = new URL(story.audio, window.location.origin).href;
    if (audio.src !== absolute) audio.src = story.audio;
  }, []);

  // Deep link: #story-N selects that story (and its testament tab) on load.
  useEffect(() => {
    const applyHash = () => {
      const match = /^#story-(\d{1,2})$/.exec(window.location.hash);
      if (!match) return;
      const story = STORIES.find((s) => s.day === Number(match[1]));
      if (story) showStory(story);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [showStory]);

  // Keep the fixed bottom bar from covering the footer while it is on screen.
  useEffect(() => {
    document.body.classList.toggle("has-kids-player", Boolean(active));
    return () => document.body.classList.remove("has-kids-player");
  }, [active]);

  const playStory = (story: Story) => {
    const audio = audioRef.current;
    if (active?.day === story.day && audio && !audio.paused) {
      audio.pause();
      return;
    }
    showStory(story);
    window.history.replaceState(null, "", `#story-${story.day}`);
    if (audio) {
      // Called from the tap, so browsers count it as a user gesture and allow
      // playback; a rejection (missing file, blocked autoplay) leaves the
      // native controls usable and must not surface as an unhandled promise.
      void audio.play().catch(() => {});
    }
  };

  const playNextInTestament = () => {
    if (!active) return;
    const list = STORIES.filter((s) => s.testament === active.testament);
    const index = list.findIndex((s) => s.day === active.day);
    const next = list[index + 1];
    if (!next) return;
    showStory(next);
    window.history.replaceState(null, "", `#story-${next.day}`);
    const audio = audioRef.current;
    if (audio) void audio.play().catch(() => {});
  };

  const visible = STORIES.filter((s) => s.testament === testament);
  const tabs: { key: "OT" | "NT"; label: string; count: number }[] = [
    { key: "OT", label: "Old Testament", count: STORIES.filter((s) => s.testament === "OT").length },
    { key: "NT", label: "New Testament", count: STORIES.filter((s) => s.testament === "NT").length },
  ];

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Testament">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={testament === tab.key}
            onClick={() => setTestament(tab.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              testament === tab.key
                ? "bg-brand text-white"
                : "border border-black/10 bg-surface text-muted hover:border-brand/40 hover:text-ink"
            }`}
          >
            {tab.label}
            <span className="ml-2 hidden text-xs font-medium opacity-80 sm:inline">
              {tab.count} stories
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((story) => {
          const isActive = active?.day === story.day;
          const isPlaying = isActive && playing;
          return (
            <li key={story.day} id={`story-${story.day}`} className="scroll-mt-24">
              <button
                type="button"
                onClick={() => playStory(story)}
                aria-label={`${isPlaying ? "Pause" : "Play"} ${story.title}`}
                className={`flex h-full w-full flex-col rounded-2xl border bg-surface p-3 text-left shadow-card transition-colors hover:border-brand/40 ${
                  isActive ? "border-brand/60 ring-2 ring-brand/20" : "border-black/5"
                }`}
              >
                <span className="relative block overflow-hidden rounded-xl">
                  <img
                    src={story.thumb}
                    alt=""
                    width={480}
                    height={286}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[480/286] w-full object-cover"
                  />
                  <span
                    className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-brand shadow-card"
                    aria-hidden="true"
                  >
                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                  </span>
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-semibold leading-snug">{story.title}</span>
                  <span className="shrink-0 text-xs text-muted">
                    {formatDuration(story.durationSec)}
                  </span>
                </span>
                <span className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                  {story.scripture}
                </span>
                <span className="mt-1.5 text-sm text-muted">{story.theme}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Always mounted so the ref exists on the first tap; hidden until a story is picked. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-surface/95 backdrop-blur ${
          active ? "" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-5 sm:px-5">
          <img
            src={active?.thumb ?? "/kids-stories/day01.webp"}
            alt=""
            width={480}
            height={286}
            className="hidden h-14 w-24 rounded-lg object-cover sm:block"
          />
          <div className="min-w-0 sm:w-60">
            <p className="truncate text-sm font-semibold">{active?.title ?? ""}</p>
            <p className="truncate text-xs text-muted">
              {active
                ? `${active.scripture} · Story ${active.day} of ${STORIES.length}`
                : ""}
            </p>
          </div>
          <audio
            ref={audioRef}
            controls
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              playNextInTestament();
            }}
            className="h-10 w-full min-w-0 sm:flex-1"
          />
        </div>
      </div>
    </>
  );
}
