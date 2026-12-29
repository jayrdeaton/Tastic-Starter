# TODO

## Not checked yet (2026-12-29)

- iOS and Android: no native build has been made. Look at Rally's touch zones with two people on one phone, haptics, safe areas and the splash.
- `jrd expo new --starter tastic` from start to finish, in a new folder: that the copy installs, passes `npm run verify` and has no "Tastic Starter" left in `src` but the wordmark.

## Its own icon (decided 2026-12-29)

The app still wears Rific-Starter's art. Jay draws the new one himself, so don't generate it.

- **The design:** Rific-Starter's layout, four nodes around a center, so the two read as siblings, with a D-pad cross in place of the purple diamond. The cross is split corner to corner, the top and left arms in the title's blue (`#2196f3`) and the right and bottom arms in its red (`#f44336`), for two players, with a small white arrow on each arm so it doesn't read as a plus sign. The rings and stems stay white on dark and black on light, as Rific-Starter's are.
- **From Jay:** `icon-light.png` and `icon-dark.png` (opaque 1024px squares on `#FAFAFA` and `#050505`), and `splash-light.png` and `splash-dark.png` (the same art on a transparent background), all in `assets/images`.
- **Then:** make `public/favicon.png` from the dark splash (`sips -z 192 192 assets/images/splash-dark.png --out public/favicon.png`). In JayDeaton-Web, add 144px copies of both splashes as `public/icons/tastic-starter.png` (dark) and `tastic-starter-light.png`, and point the `@tastic` starter's `icon` in `src/constants/site.ts` at them, since it uses Rific Starter's files until then.
