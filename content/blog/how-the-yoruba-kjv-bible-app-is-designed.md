---
title: "How the Yorùbá + KJV Bible App Is Designed: Four Display Modes, Two Red Letters, One Offline Reader"
description: "Why a king james yoruba bible app needs two texts on one screen — and how the Open Yoruba Contemporary Bible and KJV are aligned, coloured, searched, and switched without losing your place."
date: 2026-12-26
tags: ["yoruba", "bilingual-bible", "bible-translation", "kjv", "red-letter", "offline-bible", "bible-app", "african-languages"]
answer: "The Yorùbá + KJV app pairs the Open Yoruba Contemporary Bible with the King James Version by exact book, chapter and verse. One setting chooses Yorùbá first, KJV first, Yorùbá only or KJV only; wide screens can show both in parallel columns, and each translation has its own red-letter ranges. Both texts are bundled for offline reading."
draft: false
---

People looking for a **king james yoruba bible**, a **kjv yoruba bible**, or a **yoruba bible kjv** are usually not asking for one translation to replace the other. They want to read in Yorùbá and keep the KJV within reach — to check a wording, follow a familiar English verse, or show both to someone at the same time.

That sounds simple until you try to put two full Bibles on a phone screen. Stack both texts under every verse and the page becomes a wall. Invent a merged text and you have quietly edited both translations. Drop one and you have defeated the point.

Here is how the **Yorùbá + KJV** app in the Word Rhythm family solves that: one canonical spine, four display modes, two independent red-letter maps, and a reader that never needs a signal.

## Two Bibles, one spine

The app bundles two complete texts:

- **Biblica® Open Yoruba Contemporary Bible™ (OYCB)** — 66 books, 31,087 verses, © 2009, 2017 Biblica, Inc., shared under CC BY-SA 4.0. The text is kept verbatim; only its storage format changed.
- **The King James Version** — 66 books, 31,102 verses, public domain.

The two are aligned by the exact triple **(book, chapter, verse)**. The KJV row stays the canonical spine for the reader, bookmarks, highlights, notes, and memory verses; the Yorùbá text is layered on at display time. Switching display modes re-composes the visible lines rather than reloading two databases or rewriting anything you saved. That is why a mode change is instant and why your highlights do not drift.

The verse counts are not identical, and the app says so rather than hiding it. OYCB has 15 fewer verses in total, reflecting omissions in modern critical editions. In **Yorùbá only**, a missing verse reads `[not in the Yorùbá text]`; in either dual mode, that line simply shows the KJV verse. Because OYCB is CC BY-SA, every shared verse, card, or clip carries the attribution *"Yorùbá text © Biblica, Inc. (CC BY-SA 4.0)"* — it cannot be switched off.

## Four display modes, one setting

A single setting — **Bible display** — decides what the reader shows:

| Mode | What you see |
| --- | --- |
| **Yorùbá + KJV (Yorùbá first)** — default | Yorùbá line first, KJV beneath it in a softer, slightly smaller italic |
| **KJV + Yorùbá (KJV first)** | KJV first, Yorùbá beneath it as the secondary line |
| **Yorùbá only** | Yorùbá text alone |
| **KJV only** | KJV text alone |

In stacked mode, the two lines sit inside the same verse block with no `Yorùbá:` or `KJV:` labels cluttering the reading column — the visual hierarchy does the work. Labels appear when you copy or share a dual-mode verse, so the text stays unambiguous outside the app.

<img src="/images/blog/yoruba-stacked-reading.webp" width="720" height="1280" alt="Yorùbá + KJV reader showing each verse in Yorùbá with the King James text beneath it" loading="lazy" decoding="async" style="width:min(100%,320px);height:auto;border-radius:16px;display:block;margin:1.5rem auto;" />

There is a deliberate boundary around small surfaces. Widgets, notifications, slide view, and read-aloud show **only the primary translation**, never a cramped stack. Whatever mode you chose determines which one that is.

## Parallel columns on a wide screen

On a tablet or a phone held sideways, stacking is not the only option. **📖 Parallel Columns** turns each verse row into two equal columns — one verse number, a thin divider, Yorùbá and KJV side by side at the same text size, with neither reduced to a footnote. A swap control puts your preferred translation on the left.

<img src="/images/blog/yoruba-parallel-columns.webp" width="1200" height="750" alt="Parallel columns on a tablet: KJV on the left and Yorùbá on the right, verse by verse, with red letter in both" loading="lazy" decoding="async" style="width:min(100%,560px);height:auto;border-radius:16px;display:block;margin:1.5rem auto;" />

It is gated on purpose: parallel columns require a dual mode, a screen at least 600 dp wide, and a font scale of 1.3 or below. Below that, the app tells you plainly that parallel needs a wider screen and keeps the stacked reading intact. Each column colours its own red letter and fills its own missing-verse placeholder; nothing about the stored data changes.

## Two red letters, not one

Red letter looks like one feature, but in a bilingual app it is two separate datasets.

The KJV's red-letter ranges are offsets counted over KJV characters. Applying those offsets to Yorùbá would colour the wrong words, so the app generates an **independent Yorùbá red-letter map** from OYCB's own curly quotation marks, using a chapter-level quotation state machine, a speaker filter calibrated against the KJV's red-letter proportions, and a short table of hand-reviewed edge cases. Three verses are deliberately left unmarked where the quotation is ambiguous.

The result covers **2,045 of 2,056** verses that carry red letter in the KJV — **99.46%**. At runtime the reader colours each translation in its own pass, bounded by that translation's own character offsets. In parallel columns, each column looks up its own map. The ranges live in separate files rather than being added as columns to the licensed Bible database, so the OYCB text remains verbatim.

## Search that understands tone marks

Yorùbá is a tonal language with diacritics: *ọ*, *ẹ*, *ṣ*, *à*, *á*, *ā*, and combinations of them. A reader who types `Olorun` should still find `Ọlọ́run`.

The app builds a separate contentless FTS index for Yorùbá on first search and folds both the index and the query — stripping tone marks and dots, case-folding, while preserving `OR`, `AND`, `NOT`, and `NEAR/n`. Homographs still need care: *omo* and *ọmọ*, or *ile*, *ilé*, and *ilẹ̀*, are different words, so the search help recommends exact quotes or `NEAR` to narrow them down. KJV search works alongside it with the same grouped and advanced query controls.

<img src="/images/blog/yoruba-tone-search.webp" width="720" height="1280" alt="Search results grouped by book in the Yorùbá + KJV app, with Yorùbá diacritics preserved in the verses" loading="lazy" decoding="async" style="width:min(100%,320px);height:auto;border-radius:16px;display:block;margin:1.5rem auto;" />

## Interface language is not text language

By default the app's menus and buttons are in English, with an optional **Yorùbá UI** (`en` / `yo` / `auto`). In `auto`, the interface follows your Bible display mode: a Yorùbá-first or Yorùbá-only reader gets Yorùbá menus, while a KJV-first or KJV-only reader gets English. More than 2,100 strings are translated; the handful left untranslated are technical strings.

Editorial writing — devotional reflections, reading-plan notes, help articles — is intentionally kept in English rather than machine-translated. Book names in the interface are also still English for now, even though the Yorùbá database has its own names such as *Gẹnẹsisi* and *Ìfihàn*. These are editorial choices, not oversights: the priority is getting the Scripture text itself right.

## Read-aloud, honestly

Most Android phones do not ship a Yorùbá system TTS voice. Rather than reading Yorùbá text with an English accent and pretending it worked, the app lists only `yo` and `en-US` voices and, when no `yo` voice is installed, **reads the KJV and tells you so** with a clear message: *"No Yorùbá voice on this device — reading the KJV instead."*

Likewise, the dedicated Sleep Audio series is not produced for Yorùbá, so this build carries TTS read-aloud only. It is better to say what is there than to imply a library that does not exist.

## What else comes along

Because Yorùbá + KJV shares the KJV app's foundation, the rest of the reader travels with it: reading plans, daily readings, highlighting in five colours, bookmarks, notes, tags, memorize, verse search, share cards and clips, and local JSON backup and restore. Both Bibles, the devotional data, and the reading material are bundled on the device — no download, no account, no signal required. (Features added later to the KJV app, such as Strong's study, Reading Review, and Sleep Audio, are not part of this build.)

## Start with both texts open

If you have been searching for a Yorùbá Bible that still lets you check the KJV, start in **Yorùbá + KJV (Yorùbá first)**, read a familiar chapter like Psalm 23 in both lines, then widen the screen and try **Parallel Columns** to see how the two texts line up verse by verse. For how the bilingual design is being extended to other African languages, see [the Yorùbá + KJV app page](/versions/yoruba); licensing and attribution details are in [the privacy policy](/privacy/yoruba).
