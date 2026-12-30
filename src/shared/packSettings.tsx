import { createSettingsSlice } from '@rific/core'
import { SettingsSection, SettingsToggle } from '@rific/feedback-press'
import { useDispatch, useSelector } from 'react-redux'

// The pack's own settings, for every game in it, saved as packSettings. A game's own options (a board's size, the ball's speed) go on
// its setup screen instead: see its settings.ts.
export interface PackSettings {
  /** The count over a game as it's played */
  showScore: boolean
}

export const { actions: packSettingsActions, reducer: packSettingsReducer } = createSettingsSlice('packSettings', {
  initialState: { showScore: true } as PackSettings
})

export const usePackSettings = (): PackSettings => useSelector((state: { packSettings: PackSettings }) => state.packSettings)

/** The pack's rows in Settings, which the shell draws under its own, on Home and over a game (SettingsSections in src/pack.ts) */
export function PackSettingsSections() {
  const dispatch = useDispatch()
  const { showScore } = usePackSettings()
  return (
    <SettingsSection label='Games'>
      <SettingsToggle label='Show Score' caption='Presses in Lights, points in Rally' icon={['counter', 'eye-off-outline']} value={showScore} onValueChange={(value) => dispatch(packSettingsActions.setShowScore(value))} />
    </SettingsSection>
  )
}
