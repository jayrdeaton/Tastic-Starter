import type { ComponentType } from 'react'

import { AchievementsDemo } from './AchievementsDemo'
import { CoreDemo } from './CoreDemo'
import { EdgeGuardDemo } from './EdgeGuardDemo'
import { GridDemo } from './GridDemo'
import { HudDemo } from './HudDemo'
import { InputDemo } from './InputDemo'
import { PhysicsDemo } from './PhysicsDemo'
import { ProfileDemo } from './ProfileDemo'
import { ShellDemo } from './ShellDemo'
import { SplitScreenDemo } from './SplitScreenDemo'
import { SpritesDemo } from './SpritesDemo'

/** The live example on each installed package's page, by the package's name (packages.ts) */
export const LIVE: Partial<Record<string, ComponentType>> = {
  achievements: AchievementsDemo,
  core: CoreDemo,
  'edge-guard': EdgeGuardDemo,
  grid: GridDemo,
  hud: HudDemo,
  input: InputDemo,
  physics: PhysicsDemo,
  profile: ProfileDemo,
  shell: ShellDemo,
  'split-screen': SplitScreenDemo,
  sprites: SpritesDemo
}
