# Contributing & Developer Guide

Everything you need to run Toes Down locally, add word packs, run tests, or build the Android TWA wrapper.

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + custom CSS tokens ("Aggie Night" theme in `src/app/globals.css`)
- PWA manifest (`src/app/manifest.ts`) + network-first Service Worker (`public/sw.js`, `public/offline.html`)
- Android Trusted Web Activity (TWA) via [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) (`android/`)
- Hermetic unit & asset tests via Node's built-in `node:test` runner
- Deployed on [Vercel](https://vercel.com)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js dev server with Turbopack |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run lint` | ESLint (`next lint`) |
| `npm test` | Hermetic unit & static-asset tests (`node:test`) |
| `npm run build` | Production Next.js build |

## Testing & CI

[.github/workflows/ci.yml](.github/workflows/ci.yml) runs `npm ci`, `typecheck`, `lint`, `test`, and `build` in the `verify` job on every push and pull request targeting `main`.

The hermetic test suite ([tests/core.test.ts](tests/core.test.ts)) has zero external test dependencies and verifies:

- Every built-in word pack in `src/data/packs/` has a valid kebab-case ID and at least 3 non-empty cards
- `isKnownPackId` rejects unknown and path-traversal inputs
- `RANKS` is strictly ascending from `0` and `rankFor` maps score boundaries accurately
- `sanitizePack` and `uniqueName` trim, deduplicate, cap, and reject invalid custom packs
- `toTitleCase` (`UC` acronym + minor words) and non-mutating Fisher–Yates `shuffle`
- Required PWA and Android TWA static files (`sw.js`, `offline.html`, icons, and valid `assetlinks.json`)

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx              # Root layout, viewport/themeColor, ServiceWorkerRegister
│   ├── page.tsx                # Screen switcher: selection → playing → results
│   ├── globals.css             # "Aggie Night" theme & component styles
│   ├── manifest.ts             # Next.js PWA web manifest (/manifest.webmanifest)
│   ├── privacy/page.tsx        # Privacy policy (/privacy)
│   └── api/
│       ├── packs/route.ts      # GET  → list of built-in packs
│       └── items/route.ts      # POST → cards for chosen pack ids
├── components/
│   ├── ServiceWorkerRegister.tsx
│   ├── brand/                  # Wordmark, ToeO, SkyDecor
│   ├── game/                   # Gameplay, GameSetup, Countdown, PlayingScreen, PausedDialog
│   ├── packs/                  # PackSelection, InstallButton, CompactTopBar, CustomPackEditor, PackActionsSheet, ImportPackDialog
│   ├── results/                # GameResults, RankBadge
│   └── ui/                     # Inline SVG Icons
├── hooks/                      # useGameState, useSwipeControls, useFullscreen, useGameSounds
├── lib/                        # packs, customPacks, ranks, shuffle, text
├── types/                      # Shared TypeScript interfaces
└── data/packs/                 # Built-in .txt word packs + packs.json metadata
public/
├── .well-known/assetlinks.json # Android Digital Asset Links (hides Chrome URL bar in TWA)
├── icons/                      # 192px, 512px, maskable 512px, Apple touch icon
├── images/                     # o-toe.png
├── sounds/                     # correct.mov, skip.mp3
├── sw.js                       # Network-first service worker
└── offline.html                # Branded offline fallback page
android/                        # Bubblewrap TWA project (keystores & APK/AAB binaries gitignored)
tests/                          # Hermetic node:test suite
docs/screenshots/               # App screenshots embedded in README.md
```

## Adding Built-in Word Packs

1. Add a `.txt` file to `src/data/packs/` with one word or phrase per line, using a kebab-case filename (e.g., `late-night-snacks.txt` → `"Late Night Snacks"`).
2. *(Optional)* Add tile metadata to `src/data/packs/packs.json` (`gold`, `cream`, `blue`, or `slate`):
   ```json
   "late-night-snacks": { "tag": "Munchies", "color": "blue", "group": "UC Davis" }
   ```
   Packs listed in `packs.json` appear first in that order; unlisted packs follow alphabetically.
3. Run `npm test` to verify the new pack loads cleanly.

## Editing Campus Ranks

Rank thresholds, icons, and headlines live in [src/lib/ranks.ts](src/lib/ranks.ts) (with badge icons in [src/components/results/RankBadge.tsx](src/components/results/RankBadge.tsx)). Keep `RANKS` sorted in ascending `min` order — `npm test` enforces this.

## Custom Pack Format & Limits

Validated in [src/lib/customPacks.ts](src/lib/customPacks.ts):

- **Limits:** max 40-char pack name, max 80-char card text, 3–300 cards, max 256 KB upload, max 6,000-char share URL (duplicates are dropped case-insensitively).
- **Share link:** Encoded in the `#pack=…` URL hash so pack contents are never sent to the server.
- **Pack file:** Plain-text `.toes-down.txt` (`Toes Down pack: <name>` on line 1, one card per line). Upload also accepts legacy `.json` pack files and plain newline-separated `.txt` lists.

## Deployment & Android TWA

- **Web (Vercel):** Merging to `main` redeploys [toesdown.marqlott.dev](https://toesdown.marqlott.dev) automatically. Both the Android TWA and iPhone Home Screen installations pick up web updates without reinstalling.
- **Android APK / AAB:** Built from `android/` using [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) (`bubblewrap build`). Signing keystores (`*.keystore`, `*.jks`) and compiled binaries (`*.apk`, `*.aab`) are gitignored — distribute APKs via **GitHub Releases** and upload `.aab` bundles to Google Play Console.
- **Digital Asset Links:** [public/.well-known/assetlinks.json](public/.well-known/assetlinks.json) proves domain ownership so Android launches the TWA fullscreen without a Chrome URL bar. When publishing via Google Play App Signing, include Google Play's App Signing SHA-256 alongside your upload key fingerprint.
