# Tastic Starter

A starter for Expo games on the `@tastic` packages, for iOS, Android and the web. Its home screen lists every `@tastic` package, each with a page that says what it does, shows its code and has a small example to try. Two small sample games show the packages working together, with everything a game needs around them: setup screens, players, stats, achievements, settings and How to Play cards. For an app that isn't a game, start from [Rific-Starter](https://github.com/jayrdeaton/Rific-Starter).

**Live demo:** [tastic.jaydeaton.com](https://tastic.jaydeaton.com), the web build of this app, with every package page and both games. Rally takes the mouse or keys on a computer, and touch on a phone.

## The Package Pages

Home (`src/demos/PackageList.tsx`) lists the packages from `src/demos/packages.ts`, and each opens at `/packages/<name>`. An included package has a live example in `src/demos/live`. The three that aren't installed, [cards](https://github.com/jayrdeaton/React-Native-Cards), [wood](https://github.com/jayrdeaton/React-Native-Wood) and [shooter](https://github.com/jayrdeaton/React-Native-Game-Shooter), show how to install them instead. Each included package's page also lists everything it exports, from `src/demos/api.ts`. A test checks both lists against what's installed, so it fails when an update adds or drops an export, until the list says so.

## The Sample Games

They're at the end of the home screen, under Working Together.


- **Lights** (`src/games/lights`): one player, no clock. Press a light and it flips with its neighbors; turn them all off. Built from plain views and [`@tastic/grid`](https://github.com/jayrdeaton/React-Native-Game-Grid).
- **Rally** (`src/games/rally`): two players in real time, the second a person or the CPU. A ball, two paddles, touch, mouse and keys. Drawn with Skia, with [`@tastic/physics`](https://github.com/jayrdeaton/React-Native-Game-Physics), [`@tastic/input`](https://github.com/jayrdeaton/React-Native-Game-Input) and [`@tastic/core`](https://github.com/jayrdeaton/React-Native-Game-Core)'s game loop.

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
2. Give the game its own home screen: in `src/app/index.tsx`, put `<HomeScreen />` from `@tastic/shell` in place of `<PackageList />`. It draws the title from `src/hero`, the games and who's playing. Then delete the package pages: `src/demos`, `src/app/packages` and `src/__tests__/packages.test.ts`.
3. Copy whichever sample is closer to your game to `src/games/<id>`, and rename its ids and store keys. List it in `src/pack.ts`, then delete the samples and their tests. Reword or replace the Show Score setting in `src/shared/packSettings.tsx`, which names them.
4. Replace `src/hero/HeroTitle.tsx`, and the art in `assets/images`. `public/favicon.png` is `splash-dark.png` at 192 pixels.
5. Run `eas init`, then `eas update:configure`.

**Before the first release, settle the names that are saved on players' devices.** The `keyPrefix` in `src/pack.ts`, each game's store keys (`lightsSettings`, `lightsAchievements` and so on), the pack's own `packSettings` and achievement ids can't change afterward without everyone starting over.

## How It Fits Together

```
src/
  pack.ts       the pack: its name, colors and games. Read this first.
  app/          routes, each a line or two around one of the shell's screens
  games/<id>/   one folder for each game, and nothing else imports it
  providers.tsx the pack's own context around every screen
  shared/       what more than one game uses
  hero/         the title on a game's home screen
  demos/        the package list and pages, to delete
```

A player can pick any color, and yellow lettering can't be read on white. So the theme's `primary` and `secondary` are for text: `paletteTone` in `src/pack.ts` draws a pale one darker in light mode, and a deep one lighter in dark mode. For what's filled with a player's color (a paddle, a light), use `usePickedColors()` from `src/shared/pickedColors.ts`, which has it as they picked it. For a solid button, `useDialogAccent()` from `@rific/dialogs` has it with a label color that reads on it.

[`@tastic/shell`](https://github.com/jayrdeaton/React-Native-Game-Shell) draws every screen but the play screens and this starter's package pages. A game hands it a `GameDefinition` (`index.ts`), and each part of that has its own file:

| File | What it's for |
| --- | --- |
| `engine.ts` | The rules, with no React, so they can be tested |
| `settings.ts` | What a player can choose, and its defaults |
| `useLoadout.tsx` | The setup screen's options |
| `PlayScreen.tsx` | The game |
| `stats.tsx` | Records, achievements and how they're shown |
| `guide.ts` | The How to Play cards |

ESLint stops a game from importing another, and `shared`, `hero`, `constants` and `demos` from importing any.

**Skia on the web** loads a separate file first (`public/canvaskit.wasm`, which `npm install` puts there), so nothing the web loads at startup may import it. A component that draws with Skia gets a host beside it: `CourtHost.tsx` for native, and `CourtHost.web.tsx`, which loads it with `lazySkia` from [`@rific/skia`](https://github.com/jayrdeaton/React-Native-Skia).

### Icons on the Web

The web version draws its icons from a small font of just the ones in use, `assets/fonts/icons.woff2`, made by [`@infinitetoken/metro-config`](https://github.com/infinitetoken/metro-config). iPhone and Android have the full set. When you add an icon, or update a package that did, a test fails until you make the font again:

```bash
npm run icon-font
```

### Adding a Setting

- **For one game** (a board's size, the ball's speed): add it to the game's `settings.ts`, and its control to `useLoadout.tsx`. It shows on the setup screen, and each player keeps their own.
- **For every game:** add it to `src/shared/packSettings.tsx`, which has one to copy, **Show Score**. It's a row in Settings, made with `SettingsSection` and `SettingsToggle` from `@rific/feedback-press`, and `src/pack.ts` hands it to the shell as `SettingsSections` and `reducers`.

## Installed Packages

The shell uses most of these for you. Each one's README has the rest.

| Package | What it's for |
| --- | --- |
| [`@tastic/shell`](https://github.com/jayrdeaton/React-Native-Game-Shell) | Every screen but the play screens, the store and the app's root |
| [`@tastic/hud`](https://github.com/jayrdeaton/React-Native-Hud) | Menus, pickers, dials, ready buttons, rows for stats, the games' Settings and How to Play |
| [`@tastic/profile`](https://github.com/jayrdeaton/React-Native-Game-Profile) | Players: a name, a color and a tag for each |
| [`@tastic/achievements`](https://github.com/jayrdeaton/React-Native-Game-Achievements) | Achievements and stats, kept for the device and for each player |
| [`@tastic/core`](https://github.com/jayrdeaton/React-Native-Game-Core) | Vectors, the game loop, pausing in the background, and which way two players face |
| [`@tastic/input`](https://github.com/jayrdeaton/React-Native-Game-Input) | Swipes, drags and keys, a keyboard on an iPad or a Mac too (`@tastic/input/keys`). Tilt as well (`@tastic/input/tilt`), which no sample uses: it needs `expo-sensors`, not installed here |
| [`@tastic/physics`](https://github.com/jayrdeaton/React-Native-Game-Physics) | Collisions, bounces, friction and gravity wells |
| [`@tastic/grid`](https://github.com/jayrdeaton/React-Native-Game-Grid) | Cells, neighbors and distances on a board |
| [`@tastic/sprites`](https://github.com/jayrdeaton/React-Native-Sprites) | Fireworks, portals, pickups and rings |
| [`@tastic/split-screen`](https://github.com/jayrdeaton/React-Native-Split-Screen) | A part of the screen for each of two to four players |
| [`@tastic/edge-guard`](https://github.com/jayrdeaton/React-Native-Edge-Guard) | Keeps the system's edge swipes from ending a game |
| [`@rific/feedback-press`](https://github.com/jayrdeaton/React-Native-Feedback-Press) | Buttons and settings rows with a sound and a buzz. ESLint stops you from using React Native's or Paper's own |
| [`@rific/dialogs`](https://github.com/jayrdeaton/React-Native-Dialogs) | `ConfirmDialog`, the cards results are shown on, and the page Stats and Settings are |
| [`@rific/skia`](https://github.com/jayrdeaton/React-Native-Skia) | `lazySkia`, which loads Skia on the web before anything draws with it |
| [`@rific/auto-paper`](https://github.com/jayrdeaton/React-Native-Auto-Paper) | The theme, made from the seats' colors, light and dark |
| [`@rific/scroll-view`](https://github.com/jayrdeaton/React-Native-Scroll-View) | `FadingScrollView`, the scrolling these pages use, from `@rific/scroll-view/fading`. The shell hands it what it needs. The rest of the package needs `react-native-keyboard-controller`, not installed here |
| [`@rific/core`](https://github.com/jayrdeaton/React-Native-Core) | Saved settings (`createSettingsSlice`), Keep Awake, and whether this is a touch screen or a computer |
| [`@rific/toaster`](https://github.com/jayrdeaton/React-Native-Toaster) | Toasts |
| [`@rific/updater`](https://github.com/jayrdeaton/Expo-Updater) | Over-the-air updates, and the toast that says one is ready (`@rific/updater/toast`), which the shell shows between games |
| [`@rific/splash-gate`](https://github.com/jayrdeaton/Expo-Splash-Gate) | Holds the splash screen until the app is ready |
| [`@rific/gestures`](https://github.com/jayrdeaton/React-Native-Gestures) | Swipe to dismiss, and pinch to zoom |
| [`@rific/focus-chain`](https://github.com/jayrdeaton/React-Focus-Chain) | Moves from one text field to the next |

## Configuration

- **`app.json`** has no EAS project, so no build or update can land on someone else's. `eas init` adds yours.
- **App ids and owner:** a copy keeps `com.infinitetoken` in its bundle id and Android package, and `jayrdeaton` as its Expo `owner`. If you aren't Infinite Token, change them in `app.json`.
- **Links in Settings:** More Games, Support and Privacy Policy open Infinite Token's pages. Set `links` in `src/pack.ts` to open your own. Page titles on the web end in "Infinite Token Games", which comes from the shell and has no setting.
- **Shared players:** the App Group `group.com.infinitetoken.tastic` lets Tastic games on one iPhone share their players. Use a group of your own team's, or take the entitlement out.
- **`plugins/withOptionalFeatures.js`** marks a portrait screen as optional on Android, so Google Play still offers the game to devices without one.
- **`.github/workflows/deploy.yml`** puts the web build on Vercel when a `v*` tag is pushed. It needs the `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` secrets, or delete it with `vercel.json`.
- **OTA updates:** raise `otaVersion` in `src/constants/release.ts` before each one. It's the version label in Settings.

## License

MIT
