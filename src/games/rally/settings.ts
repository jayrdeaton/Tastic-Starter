import type { KeyScheme } from '@tastic/input'
import { createPlayerSettings, type Seat } from '@tastic/shell'

import type { CpuLevel } from './cpu'
import type { BallSpeed } from './engine'

export interface Settings {
  scoreToWin: number
  ballSpeed: BallSpeed
  cpuLevel: CpuLevel
  /** Each seat's keys at a computer. Dragging works everywhere. */
  controlScheme: Record<Seat, KeyScheme>
}

export const DEFAULT_SETTINGS: Settings = { scoreToWin: 5, ballSpeed: 'normal', cpuLevel: 'medium', controlScheme: { 1: 'arrows', 2: 'wasd' } }

// Each player's own, saved as rallySettings and rallyControls. No two seats share keys.
export const playerSettings = createPlayerSettings<Settings, KeyScheme>({ id: 'rally', defaults: DEFAULT_SETTINGS, distinctControls: ['arrows', 'wasd', 'ijkl', 'numpad'] })
