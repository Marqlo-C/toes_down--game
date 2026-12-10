# Toes Down

**Hold it to your forehead. Moo-ve fast, guess faster.**

Toes Down is a free, mobile-first **Heads Up–style party game** made for UC Davis Aggies (and anyone who loves a good guessing game). Pick a word pack, hold your phone to your forehead, and let your friends shout clues while you race the 60-second Davis bike-lane timer.

[![Play in Browser](https://img.shields.io/badge/Play_Now-toesdown.vercel.app-FFBF00?style=for-the-badge&logo=vercel&logoColor=022851)](https://toesdown.vercel.app)
[![Download for Android](https://img.shields.io/badge/Download_for_Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Marqlo-C/toes_down--game/releases/latest)

---

## Get the App

No account, no login, no ads — just open and play.

- **Android (Full App):** Tap **Download for Android** above, download the `.apk` file from the latest release, and open it to install *(if Android asks, allow your browser to install unknown apps)*. All game updates and new word packs load automatically — you won't need to reinstall.
- **iPhone (Home Screen App):** Open [toesdown.vercel.app](https://toesdown.vercel.app) in **Safari or Chrome**, tap **`+ Install`** at the top of the screen (or tap **Share → Add to Home Screen**), and launch it fullscreen right from your Home Screen.
- **Desktop / Any Browser:** Open [toesdown.vercel.app](https://toesdown.vercel.app) and play with your keyboard arrow keys.

---

## Screenshots

### Home, How to Play & Results

| Pick Your Packs | How to Play | Round Over & Campus Rank |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home.png" alt="Toes Down home screen and pack picker" width="230" /> | <img src="docs/screenshots/how-to-play.png" alt="How to play screen" width="230" /> | <img src="docs/screenshots/results.png" alt="Round over results and rank screen" width="230" /> |

### Fullscreen Gameplay & Pause Flyout

| Active Round (Landscape + Bike-Lane Timer) | Paused Dialog (Freezes Clock) |
| :---: | :---: |
| <img src="docs/screenshots/gameplay.png" alt="Fullscreen landscape gameplay showing a word card and bike-lane timer" width="380" /> | <img src="docs/screenshots/paused.png" alt="Paused dialog overlay" width="380" /> |

### Custom Inside-Joke Packs & Sharing

| Create a Custom Pack | Share via Link or File |
| :---: | :---: |
| <img src="docs/screenshots/custom-pack-editor.png" alt="Custom pack editor bottom sheet" width="230" /> | <img src="docs/screenshots/share-pack.png" alt="Pack share and options bottom sheet" width="230" /> |

---

## How to Play

1. **Pick your packs** — Tap one or more built-in packs (you can mix UC Davis packs, Classics, and your own custom packs in the same round), then tap **Let's go, Ags!**
2. **Hold the phone to your forehead** — Tap **Go fullscreen & start**, flip your phone sideways with the screen facing your friends, and wait for the 3-2-1 countdown.
3. **Friends shout clues** — They can describe, act out, or give hints — just no saying the word itself!
4. **Swipe to score or skip** —
   - **Swipe up or down** → **Got it!** (+1 point, card flashes gold)
   - **Swipe left or right** → **Skip it** (moves to the next card)
5. **Beat the bike lane** — You have **60 seconds**. The bike rides across the top of the screen and turns Unitrans red for the final 10 seconds.
6. **See your rank** — When time runs out (or you clear every card), review your accuracy, full word recap, and campus rank — then tap **Run it back** to play again!

### Controls at a Glance

| Action | Phone (Touch) | Desktop (Keyboard) |
|---|---|---|
| **Got it (+1)** | Swipe **up** or **down** | `↑` or `↓` arrow key |
| **Skip** | Swipe **left** or **right** | `←` or `→` arrow key |
| **Pause** | Tap **⏸** (or phone Back gesture) | Tap **⏸** or `Esc` |

> **Tip:** Need to pause mid-round? Tapping Pause, pressing Back, or leaving fullscreen freezes the clock so you never lose time — and ending a round early still keeps your score.

---

## Word Packs

### UC Davis Packs (Aggie-Made)
- **UC Davis Trivia** — Campus traditions & student life: *Picnic Day, the Doxie Derby, Pajamarino, the CoHo, Eggheads*
- **Campus Landmarks** — Iconic spots around Davis: *the Death Star, the Silo, Shields Library, Mondavi Center, the Domes*
- **Only in Davis** — Classic Davis townie lore: *Farmers Market, the Toad Tunnel, bike-only traffic lights, the Causeway bats*

### Classic Packs
- **Animals**, **Movies and Shows**, **Sports**, **Act It Out**, **Food and Drink**, **Around the World**, **Famous Faces**, **Music**, **Characters**, and **Jobs**.

---

## Campus Ranks

Score higher in a 60-second round to climb all 5 Aggie ranks:

| Level | Rank | Score Needed |
|---|---|---|
| **Lvl 1** | Lost on the Quad | 0–2 |
| **Lvl 2** | Bike Circle Survivor | 3–4 |
| **Lvl 3** | Unitrans Regular | 5–6 |
| **Lvl 4** | Egghead | 7–9 |
| **Lvl 5** | **Gunrock** *(Top of the herd)* | **10+** |

---

## Custom Packs & Sharing

Want a pack of dorm inside jokes, club memes, or class trivia?

1. Scroll to **Your packs** on the home screen and tap **Make an inside-joke pack**.
2. Enter a pack name and type one word/phrase per line (at least 3 cards, up to 300).
3. Tap **Save pack** — it's saved privately on your device until you delete it.
4. **Share with friends:** Tap the **`⋯`** button on any custom pack to:
   - **Send a link** — copies/shares a link that opens Toes Down with your pack ready to import in one tap.
   - **Save file** — exports a `.toes-down.txt` file you can text or AirDrop (friends can import it via *"Got a pack file from a friend? Upload it"*).

---

## Privacy

We don't collect personal data, require accounts, or run ads/trackers. Custom packs stay locally on your device. See the full policy at [toesdown.vercel.app/privacy](https://toesdown.vercel.app/privacy).

---

## Developer Guide

### Collaborators (Google Student Developer Team)

| Name | GitHub |
|---|---|
| Marq Lott | [@Marqlo-C](https://github.com/Marqlo-C) |
| SolAbrian | [@P0RTSIDE](https://github.com/P0RTSIDE) |
| J | — |
| Vespa | — |

### Tech Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + custom CSS design tokens ("Aggie Night" theme)
- PWA manifest + network-first Service Worker (`public/sw.js`, `public/offline.html`)
- Android Trusted Web Activity (TWA) via [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) (`android/`)
- Hermetic unit & asset tests via Node's built-in `node:test` runner + GitHub Actions CI
- Deployed on [Vercel](https://vercel.com)

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run lint       # ESLint (next lint)
npm test           # Hermetic unit & data-integrity tests (node:test)
npm run build      # Production Next.js build
```

### Continuous Integration (CI)

[.github/workflows/ci.yml](.github/workflows/ci.yml) runs `typecheck`, `lint`, `test`, and `build` in the `verify` job on pushes and pull requests to `main`.

The hermetic test suite ([tests/core.test.ts](tests/core.test.ts)) runs with zero external test dependencies and verifies:
- Built-in word pack discovery, kebab-case ID validation, path-traversal rejection, and card counts
- Rank ladder ordering and score boundary mapping
- Custom pack validation, deduplication, length caps, and unique naming
- Title-casing (`UC` acronym + minor words) and non-mutating Fisher–Yates shuffling
- Required PWA/TWA static files (`sw.js`, `offline.html`, icons, and valid `assetlinks.json`)

### Project Structure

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
│       └── items/route.ts      # POST → prompts for chosen pack ids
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
├── .well-known/assetlinks.json # Android Digital Asset Links (hides browser bar in TWA)
├── icons/                      # 192px, 512px, maskable 512px, Apple touch icon
├── images/                     # o-toe.png
├── sounds/                     # correct.mov, skip.mp3
├── sw.js                       # Network-first service worker
└── offline.html                # Branded offline fallback page
android/                        # Bubblewrap TWA wrapper project (keystore & APKs gitignored)
tests/                          # Hermetic node:test suite
docs/screenshots/               # App screenshots used in this README
```

### Adding Built-in Word Packs

1. Add a `.txt` file to `src/data/packs/` with one word or phrase per line (kebab-case filename like `late-night-snacks.txt` → `"Late Night Snacks"`).
2. *(Optional)* Add display metadata in `src/data/packs/packs.json` (`gold`, `cream`, `blue`, or `slate`):
   ```json
   "late-night-snacks": { "tag": "Munchies", "color": "blue", "group": "UC Davis" }
   ```
3. Run `npm test` to verify the new pack loads cleanly.

### Android TWA & Deployment

- **Web updates:** Pushing/merging to `main` redeploys automatically on Vercel — and both the Android TWA and iPhone Home Screen installations pick up those updates automatically.
- **Android APK/AAB:** Built from `android/` via Bubblewrap (`bubblewrap build`). Signing keystores (`*.keystore`, `*.jks`) and compiled binaries (`*.apk`, `*.aab`) are gitignored; distribute APKs via **GitHub Releases** and upload `.aab` bundles to Google Play Console.
- **Digital Asset Links:** `public/.well-known/assetlinks.json` verifies domain ownership so the Android TWA launches fullscreen without a Chrome URL bar. When publishing on Google Play, add Google Play's App Signing SHA-256 alongside your upload key fingerprint.
