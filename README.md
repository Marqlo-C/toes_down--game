# Toes Down

A mobile-first "Heads Up"-style party game with fullscreen swipe controls, built-in packs, and custom pack creation.

**Live:** https://toesdown.vercel.app

[![Download for Android](https://img.shields.io/badge/Download_for_Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Marqlo-C/toes_down--game/releases/latest)

> **Android:** Click the button above, download the `.apk` from the latest release, and open it to install (game & word-pack updates load automatically).  
> **iPhone:** Open [toesdown.vercel.app](https://toesdown.vercel.app) in Safari or Chrome → tap **+ Install** (Share → Add to Home Screen).

## Collaborators (Google Student Developer Team):

| Name | GitHub |
|---|---|
| Marq Lott | @Marqlo-C |
| SolAbrian | @P0RTSIDE |
| J | — |
| Vespa | — |

## How to Play

1. Select one or more word packs
2. (Optional) Create your own custom pack
3. Tap **Go fullscreen & start**
4. Have someone give you clues for the word on screen
5. Swipe **up or down** for a correct guess
6. Swipe **left or right** to skip
7. Score as many correct guesses as you can before the 60-second timer runs out

## Current Features

- "Aggie Night" look: Aggie Blue and Gold, glass panels, candy-style 3D buttons and tiles
- Fullscreen party-play flow with swipe controls (arrow keys on desktop)
- How-to-play screen, 3-2-1 countdown, and a bike-lane timer that turns red in the last 10 seconds
- Each card shows its pack name and number
- Pause anytime: the pause button, the back gesture, or leaving fullscreen opens a Paused sheet that freezes the clock
- Results with a campus rank (Lost on the Quad → Gunrock) and matching headline, accuracy, a full word recap, and "Run it back" to replay the same packs
- Custom pack editor (name + one card per line). Custom packs are saved in the browser until you delete them
- Share custom packs: send a link (opens the game with the pack ready to add) or a `.toes-down.txt` file; upload a pack file or a plain `.txt` list (one card per line)
- Audio feedback for correct and skip

## Word Packs

**UC Davis** (Aggie-made)
- **UC Davis Trivia** — traditions and student life: Picnic Day, the Doxie Derby, Pajamarino, the CoHo, Eggheads
- **Campus Landmarks** — the Death Star, the Silo, Shields Library, Mondavi Center, the Domes
- **Only in Davis** — the town: Farmers Market, the Toad Tunnel, bike-only traffic lights, the Causeway bats

**Classics** (Heads Up–style starters)
- **Animals**, **Movies and Shows**, **Sports**, **Act It Out**, **Food and Drink**, **Around the World**, **Famous Faces**, **Music**, **Characters**, **Jobs**

Custom packs are added from the home screen and merged with selected built-in packs for each game.

## Controls

| Input | Correct | Skip |
|---|---|---|
| Touch swipe (fullscreen) | Swipe up/down | Swipe left/right |
| Keyboard arrows (desktop) | Arrow up/down | Arrow left/right |

## UX Notes

- On phones, gameplay is designed for fullscreen landscape play. Held upright, the layout stacks the card above the counters.
- If fullscreen is interrupted or the back gesture fires mid-round, the game pauses; Resume restores fullscreen.
- iPhone Safari can't go fullscreen, so the "Go fullscreen" prompt is hidden there.

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Deployed on [Vercel](https://vercel.com)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
npm run build      # production build
```

## Project Structure

```
src/
├── app/                     # Next.js App Router: routing only
│   ├── layout.tsx
│   ├── page.tsx             # switches between selection → playing → results
│   ├── globals.css
│   └── api/
│       ├── packs/route.ts   # GET  → list of built-in packs
│       └── items/route.ts   # POST → prompts for the chosen pack ids
├── components/
│   ├── brand/               # Wordmark, ToeO (the toe "o"), SkyDecor (cow spots + sparkles)
│   ├── game/                # Gameplay orchestrator + GameSetup, Countdown, PlayingScreen, PausedDialog
│   ├── packs/               # PackSelection home screen + CustomPackEditor sheet
│   ├── results/             # GameResults
│   └── ui/                  # Icons
├── hooks/                   # useGameState, useSwipeControls, useFullscreen, useGameSounds
├── lib/                     # packs (server-only file access), customPacks (saving + sharing), ranks, text, shuffle
├── types/                   # shared game types
└── data/packs/              # built-in word packs, one .txt per pack, plus packs.json settings
public/
├── images/                  # o-toe.png
└── sounds/                  # correct.mov, skip.mp3
```

## Deployment

Deployed via Vercel. Any push to `main` triggers an automatic redeploy.

To deploy your own instance:
1. Fork the repo
2. Import it at [vercel.com](https://vercel.com)
3. Vercel auto-detects Next.js — just click Deploy

## Adding Word Packs

Add a `.txt` file to `src/data/packs/` with one word or phrase per line. Name it in kebab-case (`late-night-snacks.txt`); the display name is generated from the file name ("Late Night Snacks"). It appears as a selectable pack automatically.

To give a pack a tag and tile color, add it to `src/data/packs/packs.json`:

```json
"late-night-snacks": { "tag": "Munchies", "color": "blue" }
```

Colors: `gold`, `cream`, `blue`, `slate`. Packs listed there show first, in that order; any others follow alphabetically with no tag.

## Ranks

The rank ladder and results headlines live in `src/lib/ranks.ts`. Each rank has a name, the minimum correct answers to earn it, and a headline. Keep the list sorted by `min`.

## Sharing Custom Packs

Custom packs never touch the server. They're saved in the player's browser (`localStorage`) and shared in two ways:

- **Link:** the pack is encoded in the URL's `#pack=…` hash, which browsers don't send to the server. Opening the link shows a preview before anything is added. Very large packs are too long for a link, so the game offers the file instead.
- **File:** a plain-text `.toes-down.txt` file: the first line is `Toes Down pack: <name>`, then one card per line. It's text because Android's share sheet only accepts certain file types. Uploading also accepts older `.json` pack files and any plain list (named after the file).

Everything imported is validated in `src/lib/customPacks.ts`: max 40-character names, 80-character cards, and 300 cards; duplicates are dropped; at least 3 cards are required.
