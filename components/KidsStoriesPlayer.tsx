"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import storiesData from "@/data/kids-stories.json";
import { SITE_ORIGIN, isEmbeddedOnOtherSite } from "@/lib/embed";

interface Plate {
  startSec: number;
  url: string;
}

interface Caption {
  startSec: number;
  endSec: number;
  text: string;
}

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
  plates: Plate[];
  audio: string;
  captions?: Caption[];
}

const STORIES = storiesData.stories as Story[];
const CAPTIONS_STORAGE_KEY = "kids-stories-captions-on";

function formatDuration(totalSec: number): string {
  const minutes = Math.floor(totalSec / 60);
  const seconds = totalSec % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function plateIndexFor(plates: Plate[], time: number): number {
  let index = 0;
  for (let i = 0; i < plates.length; i++) {
    if (time >= plates[i].startSec) index = i;
  }
  return index;
}

/** The caption line spoken at [time], or "" when off-window (held through its trailing pause). */
function captionTextFor(captions: Caption[] | undefined, time: number): string {
  if (!captions) return "";
  for (let i = captions.length - 1; i >= 0; i--) {
    if (time >= captions[i].startSec) {
      return time <= captions[i].endSec ? captions[i].text : "";
    }
  }
  return "";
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

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M5.3 4.2 10 8.9l4.7-4.7 1.1 1.1L11.1 10l4.7 4.7-1.1 1.1L10 11.1l-4.7 4.7-1.1-1.1L8.9 10 4.2 5.3z" />
    </svg>
  );
}

function CaptionsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm-8 8H9.5v-.5h-2v3h2V14H11v1a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1H10a1 1 0 0 1 1 1v1Zm7.5 0H17v-.5h-2v3h2V14h1.5v1a1 1 0 0 1-1 1H13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1v1Z" />
    </svg>
  );
}

/**
 * The /kids-stories grid + one shared story dialog.
 *
 * Tapping a card opens a modal `<dialog>` laid out like the app's player: the
 * story's 5 illustration plates on top (crossfading as the narration reaches
 * each plate's `startSec`, with dots to jump between them) and one shared
 * `<audio controls>` element underneath. Only one player (and one stream
 * request) exists for all 50 stories. Audio is requested on demand from
 * `/listen/audio/kids/dayNN.m4a`, which the Worker streams out of R2 — see
 * worker/index.ts.
 *
 * `/kids-stories#story-12` opens the dialog on story 12 without autoplaying,
 * and the address bar follows each pick, so a single story can be linked or
 * shared.
 */
export default function KidsStoriesPlayer() {
  const [testament, setTestament] = useState<"OT" | "NT">("OT");
  const [active, setActive] = useState<Story | null>(null);
  const [embeddedElsewhere, setEmbeddedElsewhere] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [plateIndex, setPlateIndex] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [caption, setCaption] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openStory = useCallback((story: Story, autoplay: boolean) => {
    setTestament(story.testament);
    setActive(story);
    setPlateIndex(0);
    setPlaying(false);
    setCaption("");
    const audio = audioRef.current;
    if (audio) {
      const absolute = new URL(story.audio, window.location.origin).href;
      if (audio.src !== absolute) {
        audio.src = story.audio;
        audio.currentTime = 0;
      } else {
        audio.currentTime = 0;
      }
      if (autoplay) {
        // Called from a tap (or the ended handler of a playing story), so
        // browsers allow it; a rejection (missing file, blocked autoplay)
        // leaves the native controls usable and must not go unhandled.
        void audio.play().catch(() => {});
      }
    }
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    window.history.replaceState(null, "", `#story-${story.day}`);
  }, []);

  const resetPlayer = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
    setPlateIndex(0);
    document.documentElement.style.overflow = "";
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }, []);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    resetPlayer();
  }, [resetPlayer]);

  // Own-site visits render unchanged; only a foreign iframe gets the
  // attribution links (checked client-side so the static HTML stays clean).
  useEffect(() => {
    setEmbeddedElsewhere(isEmbeddedOnOtherSite());
  }, []);

  // Restore the caption preference so a reader who turned captions on keeps them on.
  useEffect(() => {
    try {
      setCaptionsOn(window.localStorage.getItem(CAPTIONS_STORAGE_KEY) === "1");
    } catch {
      // Storage blocked (private mode): captions stay off, which is the safe default.
    }
  }, []);

  // Deep link: #story-N opens that story (and its testament tab) on load.
  useEffect(() => {
    const applyHash = () => {
      const match = /^#story-(\d{1,2})$/.exec(window.location.hash);
      if (!match) return;
      const story = STORIES.find((s) => s.day === Number(match[1]));
      if (story) openStory(story, false);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.removeEventListener("hashchange", applyHash);
      document.documentElement.style.overflow = "";
    };
  }, [openStory]);

  const syncPlate = () => {
    const audio = audioRef.current;
    if (!audio || !active) return;
    const time = audio.currentTime;
    setPlateIndex(plateIndexFor(active.plates, time));
    setCaption(captionsOn ? captionTextFor(active.captions, time) : "");
  };

  const toggleCaptions = () => {
    if (!active || !active.captions || active.captions.length === 0) return;
    const next = !captionsOn;
    setCaptionsOn(next);
    try {
      window.localStorage.setItem(CAPTIONS_STORAGE_KEY, next ? "1" : "0");
    } catch {
      // Ignore storage failures; the in-session toggle still works.
    }
    const audio = audioRef.current;
    setCaption(next && audio ? captionTextFor(active.captions, audio.currentTime) : "");
  };

  const seekToPlate = (index: number) => {
    setPlateIndex(index);
    const audio = audioRef.current;
    if (!audio || !active) return;
    try {
      audio.currentTime = active.plates[index].startSec + 0.01;
    } catch {
      // Metadata not ready yet: the plate still switches and the seeked
      // handler will land on the right plate once the audio loads.
    }
  };

  const stepStory = (delta: number) => {
    if (!active) return;
    const index = STORIES.findIndex((s) => s.day === active.day);
    const next = STORIES[index + delta];
    if (next) openStory(next, true);
  };

  const activeIndex = active ? STORIES.findIndex((s) => s.day === active.day) : -1;
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex >= 0 && activeIndex < STORIES.length - 1;
  // The dialog's furniture renders even before any story is picked so the
  // single <audio> element exists in the DOM on the very first tap (a ref
  // assigned during that tap's state update would still be null).
  const story = active ?? STORIES[0];
  const hasCaptions = !!story.captions && story.captions.length > 0;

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
                onClick={() => openStory(story, true)}
                aria-label={`Play ${story.title}`}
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

      {/* Always mounted (closed dialogs are display:none) so the audio ref is
          live on the first tap. */}
      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          // Escape: route it through closeDialog instead of letting the browser
          // close natively, so every close path shares the same synchronous
          // reset (a native close event can arrive late, even after the dialog
          // has been reopened on another story).
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
        aria-label={active ? `${story.title} — ${story.scripture}` : "Story player"}
        className="kids-story-dialog m-auto w-[calc(100vw-1.5rem)] max-w-2xl rounded-2xl border-0 bg-surface p-0 text-ink shadow-xl outline-none"
      >
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex items-start justify-between gap-3 px-4 pt-3 sm:px-5 sm:pt-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                {story.testament === "OT" ? "Old Testament" : "New Testament"}
              </p>
              <h2 className="truncate text-base font-semibold leading-snug sm:text-lg">
                {story.title}
              </h2>
              {embeddedElsewhere && (
                <a
                  href={`${SITE_ORIGIN}/kids-stories#story-${story.day}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block truncate text-xs font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
                >
                  wordrhythm.app
                </a>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {hasCaptions && (
                <button
                  type="button"
                  onClick={toggleCaptions}
                  aria-pressed={captionsOn}
                  aria-label={captionsOn ? "Hide captions" : "Show captions"}
                  title={captionsOn ? "Captions on" : "Captions off"}
                  className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
                    captionsOn
                      ? "bg-brand/10 text-brand"
                      : "text-muted hover:bg-black/5 hover:text-ink"
                  }`}
                >
                  <CaptionsIcon />
                </button>
              )}
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close player"
                className="-mr-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-ink"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div className="mt-3 shrink-0 px-4 sm:px-5">
            <div className="relative aspect-[480/286] w-full overflow-hidden rounded-xl bg-black/5">
              {story.plates.map((plate, index) => (
                <img
                  key={plate.url}
                  src={plate.url}
                  alt={active && index === plateIndex ? `${story.title} illustration ${index + 1}` : ""}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    index === plateIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 bg-gradient-to-t from-black/45 to-transparent px-3 pb-2.5 pt-6">
                {story.plates.map((plate, index) => (
                  <button
                    key={plate.url}
                    type="button"
                    onClick={() => seekToPlate(index)}
                    aria-label={`Show illustration ${index + 1}`}
                    aria-current={index === plateIndex ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all ${
                      index === plateIndex
                        ? "w-5 bg-white"
                        : "w-1.5 bg-white/60 hover:bg-white/90"
                    }`}
                  />
                ))}
              </div>
              {captionsOn && caption && (
                <p className="pointer-events-none absolute inset-x-3 bottom-8 mx-auto max-w-xl rounded-lg bg-black/65 px-3 py-2 text-center text-sm font-medium leading-snug text-white sm:text-base">
                  {caption}
                </p>
              )}
            </div>
          </div>

          <div className="min-h-0 overflow-y-auto px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                {story.scripture}
              </p>
              <p className="text-xs text-muted">
                {story.theme} · {formatDuration(story.durationSec)}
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
                if (hasNext) stepStory(1);
              }}
              onTimeUpdate={syncPlate}
              onSeeked={syncPlate}
              onLoadedMetadata={syncPlate}
              className="mt-3 h-11 w-full"
            />

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => stepStory(-1)}
                disabled={!hasPrev}
                className="rounded-full border border-black/10 bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <div className="flex min-w-0 flex-col items-center gap-0.5">
                <span className="text-xs text-muted">
                  Story {story.day} of {STORIES.length}
                </span>
                {embeddedElsewhere && (
                  <a
                    href={`${SITE_ORIGIN}/kids-stories#story-${story.day}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
                  >
                    wordrhythm.app
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => stepStory(1)}
                disabled={!hasNext}
                className="rounded-full border border-black/10 bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
