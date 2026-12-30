# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

# Tastic-Starter

The starter new `@tastic` games are made from (`jrd expo new --starter tastic`), beside Rific-Starter for apps that aren't games. It's a thin pack on `@tastic/shell`, the same shape as the shipping packs (KeyTastic is the closest), with two small sample games. **What's here gets copied into every new game**, so a bug or a shortcut here spreads: keep it small, keep it current, and wire each package the way its README says.

**Expo has changed.** Read the exact versioned docs at https://docs.expo.dev/versions/v58.0.0/ before writing any code. This app is on SDK 58.

## Commands

```bash
npm run verify       # lint, Jest (5 suites, 34 tests), tsc
npm run lint         # run before finishing any task
npm run doctor       # expo install --fix, then expo-doctor
npm start            # dev server; .claude/launch.json runs the web one on 8132
```

`postinstall` (`setup-skia-web`) puts `canvaskit.wasm` in `public/`. It's gitignored.

## Pack structure

- `src/pack.ts` is the registry: the pack's name, wordmark, seat colors, games and store. `@tastic/shell` draws every screen but the play screens from it, so a screen that looks wrong is usually the shell's to fix (`~/Developer/React-Native-Game-Shell`), not this app's.
- `src/games/<id>/` is one game, handed over as a `GameDefinition` from its `index.ts`. **A game never imports another game, and `src/shared`, `src/hero`, `src/constants` and `src/demos` never import any.** `eslint.config.cjs` enforces both, reading the game folders from disk, so a new game is covered without a change.
- `src/demos` holds the package demos and `src/app/demos` only their routes, so a new game deletes both folders and the `DemosLink` in `src/hero/HeroTitle.tsx`. Nothing else may come to depend on them.
- `src/shared/packSettings.tsx` is the sample of a setting for the whole pack (Show Score): a `createSettingsSlice` slice saved as `packSettings`, and its rows in Settings, handed to the shell in `src/pack.ts`. A game's own options stay in its `settings.ts` and on its setup screen.
- Engines (`engine.ts`, `cpu.ts`) are plain functions with no React, and are what the tests cover. Random numbers are passed in, so tests can fix them.

## The two samples

They're here to be read and copied, so each shows one kind of game and no more:

- **Lights**: one player, turn by turn, plain views, `@tastic/grid`. A board is dealt by pressing lights on a dark board, so it can always be solved. Each light is a `switch` with `aria-checked` (react-native-web doesn't turn `accessibilityState` into it).
- **Rally**: two seats in real time, Skia, `@tastic/physics` and `@tastic/input`. The court has a fixed size (360 by 560) and is scaled to fit, so a match plays the same on every screen. `useRally` keeps the match in a ref, steps it from core's `useGameLoop` on the JS thread, and writes shared values each frame; React hears only of a score, a bounce or a serve. The mouse steers without a press only against the CPU, since two people at a computer would share it. The CPU's levels (`cpu.ts`) were tuned by simulation: `sight` is how far it sees the ball coming, and at the first values Medium and Hard never missed.

## Rules that break things quietly

- **Skia on the web.** CanvasKit loads after the page, so nothing the web loads at startup may import `@shopify/react-native-skia`. A Skia component gets a host pair: `CourtHost.tsx` for native, `CourtHost.web.tsx` through `lazySkia` (`@tastic/hud/skia`).
- **Saved names.** The `keyPrefix`, each game's store keys and achievement ids are saved on players' devices. `store.test.ts` pins them. A new game renames them before its first release, never after.
- **Stats.** `addFor` (`src/shared/stats.ts`) counts a game once for the device and once for each profile that played. The device's bucket counts every game, with or without a profile.
- **Don't mount a React Native `StatusBar`.** The shell sets it per screen (`UIViewControllerBasedStatusBarAppearance` is on).
- **Typed routes are off**, so `src/__tests__/app/routes.test.ts` checks every route written as a string in `src`.
- **The starter's name** is only ever written `Tastic Starter`, `TasticStarter`, `Tastic-Starter`, `tastic-starter` or `tasticstarter`, the forms `jrd expo new` replaces. The wordmark's two words in `src/pack.ts` aren't replaced; the README says so.
- **No EAS project in `app.json`, on purpose**, so a new game can't send a build or an update to this one's. `eas init` adds the game's own.

## Web deploy

The web build's home is `tastic.jaydeaton.com`, set up on 2026-12-29 the way Rific-Starter's is: the Vercel project `tastic-starter` on the `jaydeaton` team (not `infinite-token`, where the games live), with no Git link. A `v*` tag runs `.github/workflows/deploy.yml`, which needs the `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` repo secrets. Release with `jrd ship release <bump>`, never `vercel deploy --prod` from this Mac. A game made from this one needs its own Vercel project and secrets.

## Checking it in a browser

- Sound starts off in development and on the web. Leave it off unless sound is what's being checked.
- The browser pane slows `requestAnimationFrame` to about 2 frames a second while it's hidden, so Rally looks frozen there. It isn't.
- redux-persist logs "Error storing data ReferenceError: window is not defined" in the server's output while it renders pages. It's harmless, and the packs do the same.

## State (2026-12-29)

Checked in the browser pane at 375x812 and 1100x800, light and dark: both games start to finish against their result cards, two people at Rally on the keys, the quit dialog holding the match, stats, the demos, and a static export. Not run on iOS or Android yet.
