# Jellynauts — Dig Before Impact

A 2.5D physics digging game for CrazyGames. You play Gus, a wobbly jelly astronaut who drops onto incoming asteroids. Dig down to the glowing core and smash it before the timer runs out and the rock hits Earth. Between missions, spend your loot at Barry's Bargain Bunker on better tools, gear and helpers, and fill the museum with strange things buried in the rock.

The game opens straight into gameplay. Menus (results and shop) appear only after the first asteroid ends.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Dig | Hold left mouse (digs toward the cursor) | Touch and hold the rock |
| Walk | A / D or ← / → | Left stick |
| Jump / jetpack | Space, W or ↑ (hold in the air) | JET button |
| Throw dynamite | Right mouse, Q or E | 💣 button |
| Pause | Esc / P | ⏸ button |

## Run and build

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

## Upload to CrazyGames

1. Run `npm run build`. A prebuilt `dist/` is also committed.
2. Zip the contents of `dist/`, so that `index.html` sits at the root of the zip, and upload it in the CrazyGames developer portal.

`index.html` loads the CrazyGames SDK v3. All SDK calls go through `src/sdk.js`, which falls back to doing nothing if the SDK isn't there, so the game also runs as a plain web page. It handles:

- `loadingStart` / `loadingStop` around boot.
- `gameplayStart` when a mission begins and `gameplayStop` when it ends or the game is paused.
- `happytime` on a win.
- A midgame ad before each mission after the first.
- Rewarded ads: double the loot after a win, or rewind the clock by 30 seconds after a loss (once per mission).
- Muting audio and freezing the game while an ad plays, and following the SDK's mute setting.
- Saving progress through the SDK's data module, with `localStorage` as a backup.

## Project layout

```
src/
  main.js            app boot, render loop, mission/shop flow
  sdk.js             CrazyGames SDK wrapper
  audio.js           procedural Web Audio music & sfx
  data.js            tools, upgrades, ores, artifacts, dialogue
  world/             asteroid generation, density-grid terrain, digging
  game/              mission rules, player, entities, events, camera, input
  models/            procedural 3D models (jellies, tools, props, ores, artifacts)
  render/            materials, textures, sky, post-processing, shop scene
  ui/                HUD, dialogue, results, shop, settings
```
