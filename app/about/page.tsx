import type { Metadata } from "next";
import Link from "next/link";
import { versions } from "@/lib/versions";

export const metadata: Metadata = {
  title: "Why each language deserves its own Bible app",
  description:
    "Why Word Rhythm builds a separate Bible app for each language and translation: devotionals written for that language, search that understands its script, and review questions in its own words.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Why each language deserves its own Bible app · Word Rhythm",
    description:
      "More than translating the Bible — building a complete reading, devotional and study experience around each language.",
    url: "/about",
  },
};

/** The five layers every app has to build for its language, not translate into it. */
const pillars = [
  {
    title: "Bible Text",
    body: "One translation, one database, one editorial standard, complete and offline. Where readers study two texts at once — the Yorùbá and Igbo apps pair their contemporary Bible with the KJV — both are first-class, with red letter in each.",
  },
  {
    title: "Devotional Content",
    body: "Morning, day, evening and sleep, each with a theme, a reflection and a prayer. A devotional written for English readers and translated into Kiswahili reads like a translation. One written in Kiswahili reads like an invitation.",
  },
  {
    title: "Language-aware Search",
    body: "Accents, diacritics, tone marks, word boundaries and normalisation differ by script. Search should index the language as it is actually written — and keep exact Scripture matches apart from related themes.",
  },
  {
    title: "Chapter & Verse Review",
    body: "In the app this is Reading Review: for each passage and each verse, a question, an answer, and the verse quoted word for word. The question has to be one a reader of that language would ask; a translated question can introduce ambiguity, or change what the verse means.",
  },
  {
    title: "Language-specific Experience",
    body: "Interface terms, fonts, typography and reading habits. Sleep, Noche, Noite, Nuit, Nacht, Usiku, Bacci, 睡前 — one slot, eight words, and none of them is quite a translation of the others.",
  },
];

/** Why a single `LIKE '%word%'` index is not enough in each script. */
const searchChallenges = [
  {
    language: "English",
    detail:
      "Case, punctuation and inflected forms. Love, loved and loveth are one idea and three different strings.",
  },
  {
    language: "中文",
    detail:
      "No spaces between words, so there is no obvious token to match. Simplified and traditional forms, plus variant characters, need normalising first.",
  },
  {
    language: "Español",
    detail:
      "Accents and inflections. A reader who types corazon means corazón — and expects the same verses back.",
  },
  {
    language: "Português",
    detail:
      "Accents and verb forms. Coração typed as coracao, or a different ending on the same verb, should not come back empty.",
  },
  {
    language: "Français",
    detail:
      "Accents, elision and apostrophes. L’Éternel is one word to a reader and several tokens to a naive index.",
  },
  {
    language: "Deutsch",
    detail:
      "Umlauts, ß and inflection. Gnade and gnädig share a root but not a string.",
  },
  {
    language: "Svenska",
    detail:
      "Å, ä and ö are letters in their own right, not accented a and o. Folding them as such quietly loses verses.",
  },
  {
    language: "العربية",
    detail:
      "Tashkeel, hamza and alef variants. The text is fully vocalised; readers type it without the marks.",
  },
  {
    language: "Yorùbá",
    detail:
      "Tone marks and sub-dotted letters. Ọ and o are different letters, and tone marks are often dropped when typing.",
  },
  {
    language: "Igbo",
    detail:
      "Diacritics and dotted letters — ị, ọ, ụ, ṅ — which are commonly typed without the dots.",
  },
  {
    language: "Hausa",
    detail:
      "Hooked letters (ɓ, ɗ, ƙ) and tone marks, which readers frequently type as plain b, d, k.",
  },
];

/** What a single multi-version app would have to switch on the fly. */
const costs = [
  "Devotionals would have to switch with the Bible version, because a devotional is tied to the reader’s language, not to the text above it.",
  "Search would have to swap normalisation rules, indexes and ranking per language at query time.",
  "Review questions would have to be stored per language and per translation, not per app.",
  "Databases, content updates, caching and feature flags all get more complex — and every new translation touches every one of them.",
];

const platformRows = [
  {
    label: "Focus",
    platform: "Gather many translations in one place.",
    wordRhythm: "Build one complete experience for one language and translation.",
  },
  {
    label: "Devotionals",
    platform: "A multilingual content library.",
    wordRhythm: "A content system generated, reviewed and maintained for that language.",
  },
  {
    label: "Search",
    platform: "Built for broad reading needs.",
    wordRhythm: "Tuned to one language’s script and one reader’s study needs.",
  },
  {
    label: "Study",
    platform: "Many reading and study resources.",
    wordRhythm: "Chapter and verse understanding checks in the reader’s own words.",
  },
  {
    label: "Architecture",
    platform: "One app, many translations.",
    wordRhythm: "One language and translation, one app.",
  },
];

export default function AboutPage() {
  const live = versions.filter((v) => v.status === "live").length;

  const stats = [
    { value: `${versions.length}`, label: "translations, each with its own app" },
    { value: `${live}`, label: "available on Google Play today" },
    { value: "4", label: "daily slots in every devotional app" },
    { value: "1", label: "language per app" },
  ];

  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pt-16 pb-6">
        <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              Why we build
            </p>
            <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Why each language deserves its own Bible app
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              More than translating the Bible — building a complete experience
              around each language.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-black/5 bg-surface p-4 shadow-card"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight text-brand">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-muted">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 max-w-2xl space-y-4 text-muted">
          <p className="text-lg text-ink">
            A Bible app is more than a collection of Bible translations.
          </p>
          <p>
            Different languages have different ways of expressing faith,
            understanding Scripture, asking questions, and reflecting on
            God’s Word. That is why simply adding more translations to one app
            never quite gets there: the text arrives, and everything around it
            stays in the language it was written in first.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          What a dedicated app actually changes
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Five layers are built for a language, not translated into it.
        </p>

        <ol className="mt-8 max-w-3xl border-t border-black/10">
          {pillars.map((pillar, i) => (
            <li
              key={pillar.title}
              className="flex gap-5 border-b border-black/10 py-6"
            >
              <span className="mt-0.5 text-sm font-semibold tabular-nums text-brand/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Search is not one algorithm
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          The same query behaves differently in every script. These are the
          problems a plain substring match runs into — before it has even begun
          to decide what the reader is asking.
        </p>

        <dl className="mt-8 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-surface shadow-card sm:hidden">
          {searchChallenges.map((row) => (
            <div key={row.language} className="p-5">
              <dt className="font-semibold text-ink">{row.language}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                {row.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-black/5 bg-surface shadow-card sm:block">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/10">
                <th
                  scope="col"
                  className="whitespace-nowrap px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                >
                  Language
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                >
                  What a plain text search gets wrong
                </th>
              </tr>
            </thead>
            <tbody>
              {searchChallenges.map((row) => (
                <tr
                  key={row.language}
                  className="border-b border-black/5 align-top last:border-0"
                >
                  <th
                    scope="row"
                    className="whitespace-nowrap px-5 py-4 font-semibold text-ink"
                  >
                    {row.language}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-muted">
                    {row.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-black/5 bg-surface p-5 shadow-card">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">
              Exact match
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The word is in the verse. A reader studying Scripture can see the
              reference and check it, character for character.
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-surface p-5 shadow-card">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">
              Related theme
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The passage speaks to the same idea. Useful for comfort and
              devotion — but it is not evidence that the word appears.
            </p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-muted">
          A study tool should keep those two apart rather than blending them
          into one ranked list. Exact phrase, word, prefix, and AND / OR / NOT /
          NEAR are controls a reader needs — and they have to mean the same
          thing in every language the app supports.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Questions have to sound like the reader
            </h2>
            <p className="mt-3 text-muted">
              Reading Review is where a Bible app stops being a text viewer and
              becomes a study tool.
            </p>
          </div>
          <div className="space-y-4 text-muted">
            <p>
              For each passage and each verse the app offers a question, an
              answer, and the verse quoted verbatim. Chapter Review asks whether
              you followed the passage — who is speaking, what happened, why it
              matters. Verse Review asks what a single verse actually says.
            </p>
            <p>
              Written in the language, both check understanding. Translated from
              another language, they can introduce ambiguity, or quietly change
              what the verse means. That is not a translation task. It is
              writing.
            </p>
            <p className="font-semibold text-ink">
              So the question is written for the language, not translated into
              it.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Why one app per language, not one app with {versions.length} tabs
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Put every translation into a single app and these are the things that
          have to switch on the fly:
        </p>

        <ul className="mt-8 max-w-3xl space-y-4">
          {costs.map((cost) => (
            <li
              key={cost}
              className="flex gap-3 rounded-2xl border border-black/5 bg-surface p-5 text-sm leading-relaxed text-muted shadow-card"
            >
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              <span>{cost}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-3xl text-muted">
          That is engineering cost. The larger cost is editorial: one shared
          pipeline encourages one content system, with translation as an
          afterthought. Separate apps make each language’s content its own
          product, with its own generation, review and maintenance.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          A different question, not a better answer
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Large multi-version platforms — YouVersion is the obvious example —
          are not doing this badly. They are answering a different question:
          how to put as many translations as possible in front of as many
          readers as possible. These apps answer a narrower one, one language
          at a time.
        </p>

        <ul className="mt-8 space-y-4 sm:hidden">
          {platformRows.map((row) => (
            <li
              key={row.label}
              className="rounded-2xl border border-black/5 bg-surface p-5 shadow-card"
            >
              <p className="font-semibold">{row.label}</p>
              <dl className="mt-3 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Platform
                  </dt>
                  <dd className="mt-1 text-muted">{row.platform}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                    Word Rhythm
                  </dt>
                  <dd className="mt-1 text-muted">{row.wordRhythm}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-black/5 bg-surface shadow-card sm:block">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/10">
                <th scope="col" className="px-5 py-4">
                  <span className="sr-only">Aspect</span>
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted"
                >
                  A multi-version platform
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand"
                >
                  Word Rhythm’s per-language model
                </th>
              </tr>
            </thead>
            <tbody>
              {platformRows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-black/5 align-top last:border-0"
                >
                  <th
                    scope="row"
                    className="whitespace-nowrap px-5 py-4 font-semibold text-ink"
                  >
                    {row.label}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-muted">
                    {row.platform}
                  </td>
                  <td className="px-5 py-4 leading-relaxed text-muted">
                    {row.wordRhythm}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 max-w-3xl text-muted">
          The advantage is not the number of translations counted in one list.
          It is that behind each app sits a separate body of devotionals, search
          rules and study material — built for the people who read that
          language.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="overflow-hidden rounded-2xl bg-brand px-8 py-12 text-center text-white shadow-card">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
            Our position
          </p>
          <p className="mx-auto mt-3 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
            One language. One dedicated Bible experience.
          </p>
          <p className="mx-auto mt-3 max-w-lg opacity-90">
            Not more translations in one app — a complete reading, devotional
            and study experience for each language we support.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/versions"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-brand transition-transform hover:-translate-y-0.5"
            >
              Browse {live} translations
            </Link>
            <Link
              href="/kjv"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Read the KJV
            </Link>
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-muted">
          Each app ships independently, so the Google Play listing — not this
          page — is the source of truth for what a particular build includes.
        </p>
      </section>
    </>
  );
}
