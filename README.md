# Tastic Starter

A starter for Expo games on the `@tastic` packages, for iOS, Android and the web. It has two small sample games to copy from, and everything around them: a home screen, setup screens, players, stats, achievements, settings and How to Play cards. For an app that isn't a game, start from [Rific-Starter](https://github.com/jayrdeaton/Rific-Starter).

**Live demo:** [tastic.jaydeaton.com](https://tastic.jaydeaton.com), the web build of this app, with both games to play. Rally takes the mouse or keys on a computer, and touch on a phone.

## The Sample Games

- **Lights** (`src/games/lights`): one player, no clock. Press a light and it flips with its neighbors; turn them all off. Built from plain views and [`@tastic/grid`](https://github.com/jayrdeaton/React-Native-Game-Grid).
- **Rally** (`src/games/rally`): two players in real time, the second a person or the CPU. A ball, two paddles, touch, mouse and keys. Drawn with Skia, with [`@tastic/physics`](https://github.com/jayrdeaton/React-Native-Game-Physics), [`@tastic/input`](https://github.com/jayrdeaton/React-Native-Game-Input) and [`@tastic/core`](https://github.com/jayrdeaton/React-Native-Game-Core)'s game loop.

**Package Demos** on the home screen has pages for `@tastic/grid` and `@tastic/sprites`, and links to the packages that aren't installed here: [map](https://github.com/jayrdeaton/React-Native-Game-Map), [cards](https://github.com/jayrdeaton/React-Native-Cards), [wood](https://github.com/jayrdeaton/React-Native-Wood) and [shooter](https://github.com/jayrdeaton/React-Native-Game-Shooter).

## Getting Started

```bash
npm install
npm start        # Expo dev server
npm run verify   # lint, tests and types
```

On a phone it needs a development build, since Expo Go has no edge guard. The web needs nothing more.

### Making a Game From It

With Jay's `jrd` CLI, `jrd expo new --starter tastic` copies the last commit under the new game's name. By hand, copy the folder and replace `Tastic Starter`, `TasticStarter`, `Tastic-Starter`, `tastic-starter` and `tasticstarter`. Then:

1. Set the wordmark, seat colors and web description in `src/pack.ts`. The wordmark's two words aren't replaced for you.
2. Delete the demos: `src/demos`, `src/app/demos`, and the `DemosLink` in `src/hero/HeroTitle.tsx`.
3. Copy whichever sample is closer to your game to `src/games/<id>`, and rename its ids and store keys. List it in `src/pack.ts`, then delete the samples and their tests.
4. Replace `src/hero/HeroTitle.tsx`, and the art in `assets/images`. `public/favicon.png` is `splash-dark.png` at 192 pixels.
5. Run `eas init`, then `eas update:configure`.

**Before the first release, settle the names that are saved on players' devices.** The `keyPrefix` in `src/pack.ts`, each game's store keys (`lightsSettings`, `lightsAchievements` and so on) and achievement ids can't change afterward without everyone starting over.

## How It Fits Together

```
src/
  pack.ts       the pack: its name, colors and games. Read this first.
  app/          routes, each a line or two around one of the shell's screens
  games/<id>/   one folder for each game, and nothing else imports it
  shared/       what more than one game uses
  hero/         the home screen's title
  demos/        the package demos, to delete
```

[`@tastic/shell`](https://github.com/jayrdeaton/React-Native-Game-Shell) draws every screen but the play screens. A game hands it a `GameDefinition` (`index.ts`), and each part of that has its own file:

| File | What it's for |
| --- | --- |
| `engine.ts` | The rules, with no React, so they can be tested |
| `settings.ts` | What a player can choose, and its defaults |
| `useLoadout.tsx` | The setup screen's options |
| `PlayScreen.tsx` | The game |
| `stats.tsx` | Records, achievements and how they're shown |
| `guide.ts` | The How to Play cards |

ESLint stops a game from importing another, and `shared`, `hero`, `constants` and `demos` from importing any.

**Skia on the web** loads a separate file first (`public/canvaskit.wasm`, which `npm install` puts there), so nothing the web loads at startup may import it. A component that draws with Skia gets a host beside it: `CourtHost.tsx` for native, and `CourtHost.web.tsx`, which loads it with `lazySkia`.

## Configuration

- **`app.json`** has no EAS project, so no build or update can land on someone else's. `eas init` adds yours.
- **Shared players:** the App Group `group.com.infinitetoken.tastic` lets Tastic games on one iPhone share their players. Use a group of your own team's, or take the entitlement out.
- **`plugins/withOptionalFeatures.js`** marks a portrait screen as optional on Android, so Google Play still offers the game to devices without one.
- **`.github/workflows/deploy.yml`** puts the web build on Vercel when a `v*` tag is pushed. It needs the `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` secrets, or delete it with `vercel.json`.
- **OTA updates:** raise `otaVersion` in `src/constants/release.ts` before each one. It's the version label in Settings.

## License

MIT
