import Image from "next/image";
import { attributedPlayUrl } from "@/lib/play";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-16 pb-10 text-center sm:pt-24">
      <Image
        src="/brand/icon-176.png"
        alt="Word Rhythm app icon"
        width={88}
        height={88}
        priority
        className="mx-auto rounded-[22%] shadow-card"
      />
      <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
        Scripture for the rhythm of everyday life
      </h1>
      <p className="mx-auto mt-6 max-w-xl space-y-1 text-lg text-muted">
        <span className="block">
          God&apos;s Word, part of your daily rhythm.
        </span>
        <span className="block">
          Read in the morning, pause during the day, reflect in the evening, settle in to sleep.
        </span>
        <span className="block">
          Sleep Audio in the KJV and 和合本 apps: Scripture read softly while you fall asleep.
        </span>
        <span className="block">
          One calm companion across every translation.
        </span>
      </p>

      <div className="wr-eq mt-10 justify-center" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href={attributedPlayUrl(
            "https://play.google.com/store/apps/details?id=com.gyc.ace.kjv",
            "kjv",
            "home-hero",
          )}
          className="rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5"
        >
          Get the KJV Bible app
        </a>
        <a
          href="/versions"
          className="rounded-xl border border-black/10 bg-surface px-6 py-3 font-semibold text-ink transition-colors hover:border-brand/40"
        >
          Explore versions
        </a>
      </div>
    </section>
  );
}
