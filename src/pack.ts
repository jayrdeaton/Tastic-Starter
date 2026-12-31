import { getThirdColor, readableTone } from '@rific/auto-paper'
import { createPackStore, type GameDefinition, type PackDefinition } from '@tastic/shell'

import { release } from '@/constants/release'
import { lights } from '@/games/lights'
import { rally } from '@/games/rally'
import { HeroTitle } from '@/hero/HeroTitle'
import { PackProviders } from '@/providers'
import { packSettingsReducer, PackSettingsSections } from '@/shared/packSettings'

// The pack: its identity and its games, in Home's order. Everything else (a game's Home, the setup screens, profiles, stats, achievements,
// Settings, How to Play) is @tastic/shell's, which reads what it needs from here.
export const games: readonly GameDefinition[] = [lights, rally]

export const pack: PackDefinition = {
  name: 'Tastic Starter',
  wordmark: ['Tastic', 'Starter'],
  colorCaption: 'Tastic Starter only',
  games,
  seatColors: { 1: '#2196f3', 2: '#f44336' },
  // The theme's colors are its text as well (a button's label, a title), so a color too pale to read in light mode comes darker there, and
  // one too deep in dark mode lighter. What's filled with a player's color is drawn as they picked it: usePickedColors, and PackProviders
  // for the dialogs' buttons.
  paletteTone: readableTone,
  // The theme is made from both seats' colors, which is what the shell does without this. But then it reads the seats' colors back from
  // the theme, and would save the darker shade as the player's pick. A pack for one player at a time makes its own from seat 1's color
  // alone, with the shell's createSeatTheme.
  seatTheme: ({ 1: primary, 2: secondary }) => ({ color: { primary, secondary, tertiary: getThirdColor(primary, secondary) }, harmony: 'split-complementary' }),
  Provider: PackProviders,
  HeroTitle,
  // Every game opens a setup screen, which starts with seat 1's button
  homePlayerPicker: false,
  // Its own rows in Settings, and the store key they're saved under
  SettingsSections: PackSettingsSections,
  reducers: { packSettings: packSettingsReducer },
  // Its web pages in search results and link previews
  seo: {
    description: 'A starter for Expo games: every @tastic package on a page of its own, with an example to try, and two small games to copy from.'
  },
  otaVersion: release.otaVersion
}

// The one store, saved under 'tastic-starter:root', with each game's keys named for the game. Never change this prefix or a key once the
// pack ships: every player would start over.
export const { store, persistor } = createPackStore(pack, { keyPrefix: 'tastic-starter:' })
