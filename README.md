# harbor-lights-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/h358316896-ai/harbor-lights-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/h358316896-ai/harbor-lights-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Harbor Lights — Spot the Difference.** An original, hand-drawn spot-the-difference game that plays offline in a desktop browser from static files. Three scenes — Harbor at Dusk, Mountain Teahouse and Night Market — each hide seven differences between the original picture and its changed copy: 21 to find in all. Click a difference on either picture to ring it on both; the Remaining counter, progress dots, timer and score keep the pressure on. Wrong clicks cost points, a hint (H) glows gold around one unfound difference, and scenes can be revisited in any order with the scene tabs or the 1/2/3 keys.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 — or simply open game/index.html in desktop Chrome.
# Hand-in build (what the grader runs):  MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to play

- Click a spot that differs between the two pictures; a green ring marks it on both copies.
- Find all 7 in a scene, then move on with **N** or the scene tabs. Finish all three scenes (21 differences) to complete the game.
- Keys: **H** hint (−40 points), **R** restart scene, **1/2/3** jump to a scene, **N** next scene. A wrong click costs 25 points.

## Files

- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored library.
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged.
- `game/index.html` + `game/style.css` — the page and its chrome.
- `game/src/scenes.js` — the three scenes and their difference lists (one painter draws both copies).
- `game/src/game.js` — the rules: state, clicks, scoring, hints, timer.
- `game/src/render.js` — canvas drawing: panels, found rings, hint glow, status bar, win overlay.
- `game/src/main.js` — page wiring: input, HUD, buttons, keys and the screenshot states.
- `screenshots/` — four real renders of the game in a browser (three mid-game scenes and the completion screen).

---

<sub>Entered on [make.fun](https://make.fun/?ref=gjmebm9x&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
