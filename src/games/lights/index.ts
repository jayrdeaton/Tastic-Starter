import type { GameDefinition } from '@tastic/shell'

import { LightsIcon } from './components/LightsIcon'
import { GUIDE_STEPS, GUIDE_VERSION, guideActions, guideReducer, selectGuideVersionSeen } from './guide'
import PlayScreen from './PlayScreen'
import { playerSettings } from './settings'
import { lightsStats } from './stats'
import { useLoadout } from './useLoadout'

// The cards read no settings, so their input is one constant object (the shell compares it shallowly)
const NO_GUIDE_INPUT = {}

/** Lights, the sample for a game one person plays at their own pace. No seatTwo, so no opponent button. */
export const lights: GameDefinition = {
  id: 'lights',
  title: 'Lights',
  blurb: 'Turn every light off.',
  icon: LightsIcon,
  reducers: { ...playerSettings.reducers, ...lightsStats.reducers, lightsGuide: guideReducer },
  Provider: lightsStats.Provider,
  useLoadout,
  PlayScreen,
  StatsSections: lightsStats.StatsSections,
  AchievementList: lightsStats.AchievementList,
  resetStats: lightsStats.actions.reset,
  guide: {
    // Over the board the first time it's played
    atStart: true,
    version: GUIDE_VERSION,
    selectVersionSeen: (state) => selectGuideVersionSeen(state),
    markSeen: guideActions.markSeen,
    selectInput: () => NO_GUIDE_INPUT,
    getSteps: () => GUIDE_STEPS
  }
}
