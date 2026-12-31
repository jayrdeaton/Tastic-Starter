# TODO

## Not checked yet (2026-12-31)

- On a real phone: haptics, sound, how smooth Rally is, Rally's touch zones with two people on one phone, and Edge Guard's page. Everything else was checked in the simulators and the Android emulator.
- An iPad held sideways.
- `jrd expo new --starter tastic` from start to finish, in a new folder: that the copy installs, passes `npm run verify` and has no "Tastic Starter" left in `src` but the wordmark.

## Its own icon on jaydeaton.com

The icon itself is in (drawn 2026-12-30: Rific-Starter's four nodes around a D-pad, blue and red for two players). What's left is in JayDeaton-Web: add 144px copies of both splashes as `public/icons/tastic-starter.png` (dark) and `tastic-starter-light.png`, and point the `@tastic` starter's `icon` in `src/constants/site.ts` at them, since it uses Rific Starter's files until then.
