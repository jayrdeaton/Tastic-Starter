import type { GuideStep } from '@tastic/hud/guide'
import { createGameGuideSlice, type GameGuideContext } from '@tastic/shell'

// Bump it only when a rules change would leave the cards teaching something wrong: every player sees them once more
export const GUIDE_VERSION = 1

const slice = createGameGuideSlice('rallyGuide')
export const guideActions = slice.actions
export const selectGuideVersionSeen = slice.selectVersionSeen
export const guideReducer = slice.reducer

// The two at a computer have a mouse between them, so they're told of the keys alone
const getControls = ({ touch, mode }: Pick<GameGuideContext, 'touch' | 'mode'>) => (touch ? 'Drag anywhere on your half to slide your paddle.' : mode === 'twoPlayer' ? 'Slide your paddle with the keys you picked before the match.' : 'Slide your paddle with the mouse, or with the keys you picked before the match.')

export const getGuideSteps = (context: Pick<GameGuideContext, 'touch' | 'mode'>): GuideStep[] => [
  { title: 'Keep It Going', body: `${getControls(context)} Miss the ball and ${context.mode === 'twoPlayer' ? 'the other player' : 'the CPU'} scores.` },
  { title: 'Aim With the Ends', body: 'The middle of your paddle sends the ball straight. The ends send it wide. It gets faster with every hit.' }
]
