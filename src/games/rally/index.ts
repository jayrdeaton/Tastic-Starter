import type { GameDefinition } from '@tastic/shell'

import { RallyIcon } from './components/RallyIcon'
import { getGuideSteps, GUIDE_VERSION, guideActions, guideReducer, selectGuideVersionSeen } from './guide'
import PlayScreen from './PlayScreen'
import { playerSettings } from './settings'
import { rallyStats } from './stats'
import { useLoadout } from './useLoadout'

// The cards read no settings, so their input is one constant object (the shell compares it shallowly)
const NO_GUIDE_INPUT = {}

/** Rally, the sample for a real-time game for two: against the CPU, or two people on one screen */
export const rally: GameDefinition = {
  id: 'rally',
  title: 'Rally',
  blurb: 'Keep the ball going, and past them.',
  icon: RallyIcon,
  // Who can sit in seat 2, the first a new player's opponent
  seatTwo: ['cpu', 'person'],
  sideBySideAtComputer: true,
  reducers: { ...playerSettings.reducers, ...rallyStats.reducers, rallyGuide: guideReducer },
  Provider: rallyStats.Provider,
  useLoadout,
  PlayScreen,
  StatsSections: rallyStats.StatsSections,
  AchievementList: rallyStats.AchievementList,
  resetStats: rallyStats.actions.reset,
  guide: {
    // Over the court the first time it's played, and the match waits
    atStart: true,
    version: GUIDE_VERSION,
    selectVersionSeen: (state) => selectGuideVersionSeen(state),
    markSeen: guideActions.markSeen,
    selectInput: () => NO_GUIDE_INPUT,
    getSteps: (_input, context) => getGuideSteps(context)
  }
}
