# Toes Down

A free, mobile-first **Heads Up–style party game** built for UC Davis Aggies — hold your phone to your forehead, let your friends shout clues, and swipe your way to Gunrock.

[![Play in Browser](https://img.shields.io/badge/Play_Now-toesdown.marqlott.dev-FFBF00?style=for-the-badge&logo=vercel&logoColor=022851)](https://toesdown.marqlott.dev)
[![Download for Android](https://img.shields.io/badge/Download_for_Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Marqlo-C/toes_down--game/releases/latest)

No accounts, no ads, no tracking — works right in your browser or installed fullscreen on your phone.

## How to Play

1. **Pick your packs** — Choose one or more built-in packs (or mix in your own custom inside-joke packs), then tap **Let's go, Ags!**
2. **Hold it to your forehead** — Tap **Go fullscreen & start**, turn your phone sideways facing your friends, and wait for the 3-2-1 countdown.
3. **Guess & swipe** — Friends shout clues without saying the word. Race the 60-second Davis bike-lane timer (turns Unitrans red in the final 10 seconds):

| Action | Phone (Touch) | Desktop (Keyboard) |
|---|---|---|
| **Got it (+1)** | Swipe **up** or **down** | `↑` or `↓` |
| **Skip** | Swipe **left** or **right** | `←` or `→` |
| **Pause** | Tap **⏸** or phone Back gesture | Tap **⏸** *(or `Esc` while fullscreen)* |

Pausing freezes the clock; ending a round early still keeps your score.

## Install on Your Phone

| Platform | How to get it |
|---|---|
| **Android (APK)** | Click **Download for Android** above, download the `.apk` from the latest release, and open it to install. Game updates and new packs load automatically. |
| **iPhone (Home Screen)** | Open [toesdown.marqlott.dev](https://toesdown.marqlott.dev) in **Safari or Chrome**, tap **`+ Install`** at the top (or **Share → Add to Home Screen**), and launch it fullscreen. |
| **Desktop / Any Browser** | Open [toesdown.marqlott.dev](https://toesdown.marqlott.dev) and play immediately with arrow keys. |

## Screenshots

| Pick Your Packs | How to Play | Round Over & Rank |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home.png" alt="Home screen and pack picker" width="230" /> | <img src="docs/screenshots/how-to-play.png" alt="How to play screen" width="230" /> | <img src="docs/screenshots/results.png" alt="Round over results and rank screen" width="230" /> |

| Fullscreen Gameplay (Landscape) | Paused Dialog |
| :---: | :---: |
| <img src="docs/screenshots/gameplay.png" alt="Landscape gameplay with word card and bike-lane timer" width="380" /> | <img src="docs/screenshots/paused.png" alt="Paused dialog overlay" width="380" /> |

| Create an Inside-Joke Pack | Share via Link or File |
| :---: | :---: |
| <img src="docs/screenshots/custom-pack-editor.png" alt="Custom pack editor sheet" width="230" /> | <img src="docs/screenshots/share-pack.png" alt="Pack share options sheet" width="230" /> |

## Word Packs

| Section | Packs |
|---|---|
| **UC Davis** | **UC Davis Trivia** *(Picnic Day, Doxie Derby, Pajamarino, the CoHo, Eggheads)* · **Campus Landmarks** *(Death Star, Silo, Shields Library, Mondavi Center, Domes)* · **Only in Davis** *(Farmers Market, Toad Tunnel, bike-only traffic lights, Causeway bats)* |
| **Classics** | Animals · Movies and Shows · Sports · Act It Out · Food and Drink · Around the World · Famous Faces · Music · Characters · Jobs |
| **Your Packs** | Create custom packs on the home screen (3–300 cards) and share them with friends via a **one-tap link** or a **`.toes-down.txt` file**. |

## Campus Ranks

| Level | Rank | Score Needed |
|---|---|---|
| **Lvl 1** | Lost on the Quad | 0–2 |
| **Lvl 2** | Bike Circle Survivor | 3–4 |
| **Lvl 3** | Unitrans Regular | 5–6 |
| **Lvl 4** | Egghead | 7–9 |
| **Lvl 5** | **Gunrock** *(Top of the herd)* | **10+** |

## Good to Know

- **Android sideloading:** Installing the `.apk` from GitHub Releases prompts Android's standard *"Allow installing unknown apps"* permission once.
- **iPhone fullscreen:** iOS doesn't support a 1-click web install button or the browser Fullscreen API, so adding to your Home Screen via Safari/Chrome is the way to get fullscreen play.
- **Custom packs & privacy:** Custom packs live locally on your device (`localStorage`) and are never uploaded to a server. Full details at [toesdown.marqlott.dev/privacy](https://toesdown.marqlott.dev/privacy).
- **Internet connection:** Built-in word packs load from the web; if you lose signal, you'll see a clean offline screen instead of a broken page.

## Contributing & Credits

Want to run Toes Down locally, add new built-in word packs, run the test suite, or build the Android wrapper? See **[CONTRIBUTING.md](CONTRIBUTING.md)**.

Built by the **Google Student Developer Team**: Marq Lott ([@Marqlo-C](https://github.com/Marqlo-C)), SolAbrian ([@P0RTSIDE](https://github.com/P0RTSIDE)), J, and Vespa.
