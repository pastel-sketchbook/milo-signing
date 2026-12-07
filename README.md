# Sign with Milo

**Your first American Sign Language words, taught by a very small teacher.**

Sign with Milo is a friendly single-page site for complete beginners. Twelve
everyday signs, a fingerspelling studio for your own name, and a six-question
practice quiz — all led by Milo, a hand-drawn mascot who performs every
handshape himself.

No account. No API keys. No camera. Just Milo, a handshape, and a tip.

- **Live site:** https://pastel-sketchbook.github.io/milo-signing/
- **Repository:** https://github.com/pastel-sketchbook/milo-signing

> **Status:** 21 tests green · 12 signs · 26 fingerspelling handshapes ·
> 6-question quiz · 0 external services

Jump to: [Quick start](#quick-start) · [What's inside](#whats-inside) ·
[How it's wired](#how-its-wired) · [Quality gate](#quality-gate) ·
[Deploying](#deploying)

## Quick start

You need [Bun](https://bun.sh) and a modern browser. No `.env`, no database, no
signing glove.

```sh
bun install
bun run dev
```

Open **http://localhost:5173**. That's the whole setup.

Production build:

```sh
bun run build     # type-check + static build to dist/
bun run preview   # serve the built site locally
```

### Your first five minutes

1. On **Learn Signs**, open **Hello**, watch Milo's handshape move, and mark it
   learned. The progress pill in the header updates.
2. Switch to **Fingerspell Name**, type your name, and press **Play Sequence**.
   Try **Slow** and **Normal**, click any letter card, and open the A–Z strip
   to browse all 26 handshapes.
3. Take the **Practice Quiz**. Six clues, four options each, instant feedback,
   and a score at the end.
4. Learn all twelve signs and Milo celebrates with confetti. A strong quiz
   score gets its own burst.

## What's inside

- **12-sign beginner curriculum** — Greetings, Polite, Responses, and Everyday
  signs. Each one lists its handshape, movement, and a practical tip from Milo.
- **A mascot who signs** — Milo is drawn entirely in inline SVG. His head,
  sweater, overalls, and signing arm are composed around the real handshape, so
  the illustration changes with every sign instead of repeating one photo.
- **Animated handshapes** — each sign has a motion that matches its meaning:
  wave, forward, circle, nod, tap, lift, or a gentle pulse.
- **Sign detail modal** — a larger animated Milo, the full movement
  description, and a learned toggle. Closes with `Escape` or the backdrop.
- **Progress that survives refresh** — learned signs are stored in
  `localStorage` and shown as `n / 12` with a percentage bar. If storage is
  blocked or throws, the app still works; it just forgets between visits.
- **Fingerspelling studio** — input is normalized to A–Z, capped at 16
  characters. The spotlight shows Milo signing the active letter, with its
  description and example word. Playback runs at slow or normal speed.
- **Complete A–Z reference** — a collapsible strip of all 26 handshapes with a
  beginner example word for each.
- **Practice quiz** — six questions built from the curriculum, four unique
  options per question, immediate feedback, and a final score.
- **Accessibility** — real buttons, labelled input, `aria-live` for the
  spotlight and quiz feedback, focus-visible styles, and motion that respects
  `prefers-reduced-motion`.

## How it's wired

```text
src/
├── data/          # The curriculum and the A–Z reference, as typed data
├── lib/           # Pure, tested helpers: figures, fingerspell, quiz, storage
├── components/    # React presentation: Milo, hands, tabs, cards, modal
├── App.tsx        # Tabs, learned signs, Milo's speech
└── index.css      # Tailwind 4 theme + motion keyframes
```

**Stack:** React 19 · Vite 8 · Tailwind CSS 4 · inline SVG hands ·
Bun test · Biome · strict TypeScript

| Module | Responsibility |
|---|---|
| `data/signs.ts` | The 12 signs: word, category, handshape, movement, tip |
| `data/alphabet.ts` | A–Z descriptions and one example word per letter |
| `lib/figures.ts` | Handshape/motion mapping and the parametric `LETTER_POSES` |
| `lib/quiz.ts` | Builds six questions with an injectable RNG |
| `lib/storage.ts` | Safe `localStorage` read/write that never throws |
| `components/MiloSigner.tsx` | Composes Milo's face, body, arm, and the active hand |
| `components/MiloFace.tsx` | The shared vector head and its happy/cheer/oops moods |
| `components/HandSvg.tsx` | Whole-word handshapes and their looping motion |
| `components/LetterHand.tsx` | Per-letter fingerspelling hands from `LETTER_POSES` |

### Drawing rules

- **One source of truth per hand.** `FIGURE_SHAPE` and `FIGURE_MOTION` drive
  every sign; `LETTER_POSES` drives every letter. Descriptions in
  `data/alphabet.ts` are written to match those poses.
- **Data, not markup.** Adding a sign or letter means adding a typed entry in
  `src/data/`, not hand-editing a component.
- **Deterministic where it matters.** Quiz generation takes its randomness as
  an injected RNG. The app passes `Math.random`; tests pass a seeded generator.
- **Storage is optional.** Every read and write is guarded, so private mode and
  disabled cookies degrade to a non-persistent lesson instead of a crash.
- **Milo is vector-first.** No mascot photo is repeated across the page. The
  same `MiloHead` powers avatars, tips, and the signing scenes.
- **Key-free and CDN-free.** Fonts are bundled npm packages, icons come from
  `lucide-react`, hands are inline SVG, and nothing calls an external service.

## Quality gate

```sh
bun run check:all
```

That single command runs Biome (lint + formatting), 21 Bun tests with coverage,
strict TypeScript checking, and a production Vite build. The suite covers every
sign/letter figure mapping, fingerspell sanitizing, quiz determinism and option
uniqueness, and storage parsing/serialization.

| Script | What it does |
|---|---|
| `bun run dev` | Vite dev server with HMR |
| `bun run build` | Type-check, then build to `dist/` |
| `bun run preview` | Serve the production build |
| `bun run test` | Run the Bun test suite |
| `bun run test:watch` | Re-run tests on change |
| `bun run test:cov` | Tests with coverage |
| `bun run lint` | Biome lint |
| `bun run format` | Biome format |
| `bun run type-check` | `tsc --noEmit` |
| `bun run check:all` | The whole gate |

`Taskfile.yml` mirrors the same workflows if you prefer `task`.

## Deploying

Pushes to `main` build and publish the site with GitHub Pages via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow
runs the full quality gate, then uploads `dist/` with `VITE_BASE_PATH` set to
`/milo-signing/` so assets resolve under the project Pages URL.

**Live site:** https://pastel-sketchbook.github.io/milo-signing/

For other static hosts, `bun run build` emits `dist/` for the domain root. Set
`VITE_BASE_PATH` when hosting under a subpath. There are no server routes,
database migrations, or runtime environment variables. The only requirements
are a browser and a place to serve static files.

## What this is not

This is a beginner demo, not a certification course. The handshapes are
simplified inline SVG rather than video of a human signer, and fingerspelling
is a starting point, not a substitute for a Deaf teacher. Progress lives in
your browser only. There is no account, backend, analytics, or tracking.

If Milo helps you learn to say hello, that is exactly what he was drawn for.

---

**Meet Milo. Pick a sign. Watch the handshape move. Mark it learned.**
