import { createPlayerSettings, type Seat } from '@tastic/shell'

import type { Scramble, Size } from './engine'

// The shell keeps a control for each seat, so the type is here though there's nothing to pick
type Control = 'touch'

export interface Settings {
  size: Size
  scramble: Scramble
  controlScheme: Record<Seat, Control>
}

export const DEFAULT_SETTINGS: Settings = { size: 4, scramble: 'light', controlScheme: { 1: 'touch', 2: 'touch' } }

// Each player's own, saved as lightsSettings and lightsControls
export const playerSettings = createPlayerSettings<Settings, Control>({ id: 'lights', defaults: DEFAULT_SETTINGS })
