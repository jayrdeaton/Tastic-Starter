import type { GuideStep } from '@tastic/hud/guide'
import { createGameGuideSlice } from '@tastic/shell'

// Bump it only when a rules change would leave the cards teaching something wrong: every player sees them once more
export const GUIDE_VERSION = 1

const slice = createGameGuideSlice('lightsGuide')
export const guideActions = slice.actions
export const selectGuideVersionSeen = slice.selectVersionSeen
export const guideReducer = slice.reducer

export const GUIDE_STEPS: GuideStep[] = [
  { title: 'Lights Out', body: 'Some of the lights are on. Turn every one of them off.' },
  { title: 'Neighbors Flip Too', body: 'Press a light and it flips, along with the ones beside, above and below it.' }
]
