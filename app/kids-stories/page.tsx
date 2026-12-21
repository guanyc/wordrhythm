import type { Metadata } from "next";
import KidsStoriesPlayer from "@/components/KidsStoriesPlayer";
import kidsStories from "@/data/kids-stories.json";
import { attributedPlayUrl } from "@/lib/play";
import { getVersion } from "@/lib/versions";

const kjv = getVersion("kjv");
const storyCount = kidsStories.stories.length;

const socialTitle = `Bible Stories for Kids — ${storyCount} illustrated audio stories`;
const description =
  `My First Bible Stories: ${storyCount} gentle stories from the Old and New Testament, ` +
  "each about five minutes long, read aloud for children aged 4–7. Play them free in your " +
  "browser, or listen in the Word Rhythm: KJV Bible app.";

export const metadata: Metadata = {
  title: "Bible Stories for Kids",
  description,
  alternates: { canonical: "/kids-stories" },
  openGraph: { title: socialTitle, description, url: "/kids-stories" },
  twitter: { title: socialTitle, description },
};

/**
 * Bible Stories for Kids — the web home of the "My First Bible Stories" series.
 *
 * The story list and thumbnails come from the app's own catalogue
 * (`data/kids-stories.json` + `public/kids-stories/`, rebuilt with
 * `scripts/build-kids-stories.py`). Audio is not a static asset: the player
 * requests `/listen/audio/kids/dayNN.m4a`, which `worker/index.ts` streams
 * from the private R2 bucket for the 50 story keys only. Each story's 5
 * illustration plates are served by the public cards Worker and crossfade
 * inside the player dialog as the narration reaches them.
 */
export default function KidsStoriesPage() {
  const playUrl = attributedPlayUrl(kjv?.playUrl, "kjv", "kids-stories-page");

  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
          My First Bible Stories
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Bible Stories for Kids
        </h1>
        <p className="mt-4 text-lg text-muted">
          {storyCount} illustrated stories for little ones — 25 from the Old
          Testament and 25 from the New. Each one is gently read in about five
          minutes and ends with the verse it comes from.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Tap any story to open the player: its illustrations change as the
          story is read, with the audio right underneath. Nothing to install,
          no sign-up.
        </p>
      </div>

      <KidsStoriesPlayer />

      <div className="mt-14 rounded-2xl border border-black/5 bg-surface p-6 shadow-card">
        <h2 className="text-xl font-semibold tracking-tight">
          Read along in the app
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          The same {storyCount} stories are built into Word Rhythm: KJV Bible
          under Listening → Bible Stories for Kids — also with illustrations
          that change as the story is read, plus an offline library for
          bedtime with no signal.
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
