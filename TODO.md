# TODO

## After the package round: imports, packages and README (Jay, 2026-12-30: yes)

From the 2026-12-30 audit of the `@rific` and `@tastic` packages. `../React-Native-Hud/TODO.md` has the round and its order: this comes once those packages are out, and before the apps, which copy from here.

- **`@rific/dialogs`** (new dependency): `src/shared/ResultCard.tsx`, `src/games/rally/PlayScreen.tsx` (`ConfirmDialog`), `src/demos/DemoPage.tsx` (`ScreenFrame`) and `src/demos/live/HudDemo.tsx` (`ConfirmDialog`).
- **`@rific/skia-web`** (new dependency): `lazySkia` in `src/games/rally/components/CourtHost.web.tsx` and `src/demos/live/SkiaSpritesHost.web.tsx`.
- **`src/demos/packages.ts`:** hud's page lists Settings and result cards and shows `ConfirmDialog`. Describe what's left there. Check the pages for core, input, physics and sprites against what each lost or gained.
- **README and `.claude/CLAUDE.md`:** the "Installed Packages" table (add the two new ones, and fix the rows for hud, core and `@rific/updater`), "How It Fits Together" (`lazySkia`, line 66), and CLAUDE.md's "Skia on the web".

## Not checked yet (2026-12-30)

- iOS: only a debug build on the simulator so far. Still to look at: Rally's touch zones with two people on one phone, haptics, and Edge Guard's page on a real phone.
- Android: no build has been made.
- `jrd expo new --starter tastic` from start to finish, in a new folder: that the copy installs, passes `npm run verify` and has no "Tastic Starter" left in `src` but the wordmark.

## Its own icon on jaydeaton.com

The icon itself is in (drawn 2026-12-30: Rific-Starter's four nodes around a D-pad, blue and red for two players). What's left is in JayDeaton-Web: add 144px copies of both splashes as `public/icons/tastic-starter.png` (dark) and `tastic-starter-light.png`, and point the `@tastic` starter's `icon` in `src/constants/site.ts` at them, since it uses Rific Starter's files until then.
