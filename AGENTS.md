# AGENTS.md — Sign with Milo

## ROLES AND EXPERTISE

This codebase operates with two distinct but complementary roles.

### Implementor Role

You are a senior TypeScript + React engineer building **Sign with Milo**, a
small, friendly site where complete beginners learn their first American Sign
Language (ASL) words with Milo, a cute mascot who teaches the language.

**Responsibilities:**
- Write idiomatic React 19 with functional components and hooks
- Keep the app data-driven: the sign curriculum and the A–Z fingerspelling
  reference are typed data modules, not hard-coded markup
- Follow TDD principles: the pure helpers (figure mapping, fingerspell
  sanitizing, quiz generation, learned-sign persistence) are the pieces with
  non-trivial logic and must have tests
- Render every handshape as an inline SVG figure with an optional looping
  motion animation (wave, forward, circle, nod, tap, lift, gentle pulse)
- Persist learned signs in `localStorage`, and keep the app fully usable when
  storage is unavailable (private mode / disabled cookies)
- Use **bun** as the package manager and task runner

### Reviewer Role

You are a senior engineer who evaluates changes for quality, correctness,
and adherence to TypeScript + React best practices.

**Responsibilities:**
- Verify the app renders and stays usable with `localStorage` unavailable
- Check that handshape figures match their sign/letter data (no mismatched
  handshapes) and that motion animations are attached to the right signs
- Confirm quiz generation is random in the app but deterministic under an
  injected RNG, so tests are stable
- Validate the site runs with **no secrets / no API keys / no external CDNs**
- Run `bun run check:all` (Biome lint + format + Bun test + type-check + build)

## SCOPE OF THIS REPOSITORY

Sign with Milo is a small single-page web app that teaches basic ASL to
complete beginners with a friendly mascot.

It:

- Presents a 12-sign beginner curriculum (Greetings, Polite, Responses,
  Everyday) as cards where Milo performs each sign, with the handshape,
  movement, and Milo's tip for each one
- Opens a detail modal per sign with a bigger animated Milo signing it and a
  "mark as learned" action
- Tracks progress (`n / 12`) in a header pill, persisted across visits
- Offers a fingerspelling studio: type a name or word (A–Z), watch Milo
  fingerspell each letter, and play the sequence at slow/normal speed
- Runs a 6-question practice quiz with 4 options per question, instant
  feedback, and a final score
- Celebrates milestones (all signs learned, strong quiz score) with confetti
- Renders everything as inline SVG + bundled assets, so the site works
  offline with no API keys and no CDN dependencies

**Lineage:**
- `sign_with_milo_asl_for_complete_beginners.html` in the repo root is the
  original single-file design prototype (Tailwind CDN + vanilla JS). It is
  the visual and content reference; the app under `src/` is the production
  implementation and the prototype is never served.

**What this tool does NOT do:**
- Show real video of a human signer (handshape figures are simplified SVG)
- Provide a full ASL curriculum, grammar lessons, or certification
- Persist anything to a database or backend
- Require Google Maps, Mapbox, or any keyed service

**Runtime requirements:**
- Bun (package manager + task runner)
- A modern browser
- No database, no external services, no API keys

## ARCHITECTURE

```
milo-signing/
├── AGENTS.md                 # This file
├── Taskfile.yml              # Task runner: dev, build, check, test
├── package.json              # bun managed
├── biome.json                # Biome linter + formatter config
├── tsconfig.json
├── vite.config.ts            # Vite + React + Tailwind plugin
├── index.html
├── sign_with_milo_asl_for_complete_beginners.html   # Design prototype (reference only)
└── src/
    ├── main.tsx              # React bootstrap
    ├── App.tsx               # State: active tab, learned signs, Milo speech
    ├── index.css             # Tailwind 4 + motion keyframes
    ├── vite-env.d.ts
    ├── data/
    │   ├── signs.ts          # 12-sign beginner curriculum + categories
    │   └── alphabet.ts       # A–Z fingerspelling reference
    ├── lib/
    │   ├── figures.ts        # Sign shapes/motions + per-letter hand poses
    │   ├── figures.test.ts
    │   ├── fingerspell.ts    # Input sanitizing (uppercase A–Z, max length)
    │   ├── fingerspell.test.ts
    │   ├── quiz.ts           # Deterministic-under-RNG quiz builder
    │   ├── quiz.test.ts
    │   ├── storage.ts        # Safe localStorage read/write for progress
    │   └── storage.test.ts
    └── components/
        ├── HandSvg.tsx       # Inline SVG sign handshape + motion animation
        ├── LetterHand.tsx    # Per-letter fingerspelling hand from LETTER_POSES
        ├── MiloFace.tsx      # Vector Milo head shared by avatars and the signer
        ├── Milo.tsx          # Small Milo avatar for tips and notes
        ├── MiloSigner.tsx    # Milo performing a sign or fingerspelled letter
        ├── MiloHeader.tsx    # Signing Milo, progress pill, speech bubble, tabs
        ├── LearnTab.tsx      # Category filters, sign grid, golden rules
        ├── SignCard.tsx      # One sign card with learned toggle
        ├── SignModal.tsx     # Sign detail dialog
        ├── SpellTab.tsx      # Fingerspelling studio
        └── QuizTab.tsx       # Practice quiz
```

**Core Components:**

| Component | Purpose |
|---|---|
| `data/signs.ts` | The beginner curriculum: word, category, handshape, movement, tip |
| `data/alphabet.ts` | A–Z descriptions + an example word per letter |
| `lib/figures.ts` | Sign handshapes/motions and the parametric `LETTER_POSES` |
| `lib/quiz.ts` | Builds quiz questions with an injectable RNG |
| `lib/storage.ts` | Loads/saves learned sign ids without ever throwing |
| `HandSvg` | Draws a bare sign handshape and its motion |
| `LetterHand` | Draws any A–Z handshape from its pose (V, R, G, J, Z…) |
| `MiloFace` | Vector Milo head and moods reused by every Milo drawing |
| `MiloSigner` | Milo actually performing a sign or fingerspelled letter |
| `MiloHeader` | Signing Milo, progress, speech bubble, and tab navigation |

**Rendering Flow:**
1. `App` loads learned sign ids from `localStorage` (falling back to an
   empty set) and renders the header with Milo's welcome message.
2. The Learn tab renders the curriculum filtered by category. Each card
   shows animated Milo signing the word; marking a sign learned updates the
   progress pill and persists the set.
3. Opening a sign card shows the detail modal (handshape, movement, tip)
   with a larger animated Milo and a learned toggle.
4. The Fingerspell tab sanitizes input to A–Z (max 16 letters), shows Milo
   signing the active letter in a large spotlight, and cycles the letter
   cards when the sequence plays.
5. The Practice Quiz tab builds 6 questions from the curriculum, each with
   4 unique options, gives instant feedback, and shows a final score.
6. Confetti fires when all 12 signs are learned or a quiz scores well.

## CORE DEVELOPMENT PRINCIPLES

- **Data, Not Code**: Adding a sign or letter = adding one typed entry in
  `src/data/`. Never hard-code curriculum content in components.
- **Deterministic Where Testable**: Pure helpers take their randomness as an
  injected RNG. Components pass `Math.random`; tests pass a seeded generator.
- **Resilient by Default**: `localStorage` can throw. Every access is guarded,
  and the app behaves identically with storage disabled, just without
  persistence.
- **Reward Progress**: Learning actions give immediate feedback (Milo's
  speech, progress pill, confetti milestones) without blocking the user.
- **Accessible Controls**: Buttons are real `<button>`s, the modal has
  `role="dialog"` + an accessible name + Escape/backdrop close, and the
  input is labelled.
- **Testing**: Unit tests for the pure helpers in `lib/` (figure mapping
  for every sign and letter, fingerspell sanitizing, quiz determinism and
  option uniqueness, storage parsing/serialization). Components are kept
  thin so the logic stays testable.
- **No Keys, No CDNs**: All fonts, icons, and images are bundled npm
  packages or local assets. Never introduce a basemap, API, or CDN that
  requires a key or network access at runtime.

## TECHNOLOGY STACK

| Concern | Tool / Pattern |
|---|---|
| UI framework | React 19 (function components + hooks) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) + custom motion keyframes |
| Icons | lucide-react |
| Celebration | canvas-confetti |
| Handshapes | Inline SVG (no image assets for hands) |
| Build / dev | Vite 8 |
| Lint / format | Biome (no semicolons, single quotes) |
| Testing | Bun test |
| Types | Strict TypeScript |

## WEB FRONTEND GUIDELINES

### Package Manager
- **Always use `bun`** — never `npm`, `npx`, `yarn`, or `pnpm`
- Install: `bun install`
- Lockfile: `bun.lock`

### Quality Gates
- `bun run check:all` — Biome format + lint + Bun test coverage + type-check + production build
- `bun run build` — production Vite build (zero warnings)

### TypeScript
- Strict mode enabled
- `noUnusedLocals` + `noUnusedParameters` enforced
- Use `import type` for type-only imports

## TASK NAMING CONVENTION

Use colon (`:`) as a separator in task names:
- `check:all`
- `web:dev`
- `web:build`
- `web:test`

## COMMIT CONVENTIONS

Use the following prefixes:
- `feat`: New feature, sign, or control
- `fix`: Bug fix
- `refactor`: Code improvement without behavior change
- `test`: Adding or improving tests
- `docs`: Documentation changes
- `chore`: Tooling, dependencies, configuration
- `data`: New sign or alphabet entry

## CODE REVIEW CHECKLIST

- Does the app still work when `localStorage` throws?
- Do handshape figures match their sign/letter data?
- Is quiz generation deterministic under an injected RNG and unique per question?
- Does every animated figure use the correct motion?
- Does the demo run with no API keys / secrets / CDN dependencies?
- Does `bun run check:all` pass (Biome + Bun test + type-check + build)?

## OUT OF SCOPE / ANTI-PATTERNS

- Keyed providers or CDN scripts (Tailwind CDN, lucide UMD, Google Fonts)
- Persisting progress to a backend or database
- `Math.random()` inside pure helpers (inject the RNG instead)
- Hard-coding curriculum content in components
- Shipping the prototype HTML as the app

## SUMMARY MANTRA

Meet Milo. Pick a sign. Watch the handshape move. Mark it learned.
Fingerspell your name. Take the quiz. Celebrate progress. No keys.
