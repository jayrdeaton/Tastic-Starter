import { ControlSchemePicker, SectionedDropdown } from '@tastic/hud'
import type { MenuOption } from '@tastic/hud/lobby'
import { assignSeatScheme, type KeyScheme } from '@tastic/input'
import type { GameLoadout, LoadoutOptionsProps, RoundMode } from '@tastic/shell'
import { useCallback, useMemo } from 'react'

import { LoadoutOptions, pickRandom } from '@/shared/LoadoutOptions'

import type { CpuLevel } from './cpu'
import { type BallSpeed, otherSeat } from './engine'
import { DEFAULT_SETTINGS, playerSettings } from './settings'

const SCORE_OPTIONS: MenuOption<number>[] = [3, 5, 7, 10].map((value) => ({ value, label: `First to ${value}` }))

const SPEED_OPTIONS: MenuOption<BallSpeed>[] = [
  { value: 'slow', label: 'Slow', icon: 'speedometer-slow' },
  { value: 'normal', label: 'Normal', icon: 'speedometer-medium' },
  { value: 'fast', label: 'Fast', icon: 'speedometer' }
]

const CPU_OPTIONS: MenuOption<CpuLevel>[] = [
  { value: 'easy', label: 'Easy', icon: 'emoticon-happy-outline' },
  { value: 'medium', label: 'Medium', icon: 'emoticon-neutral-outline' },
  { value: 'hard', label: 'Hard', icon: 'emoticon-devil-outline' }
]

const KEY_OPTIONS: MenuOption<KeyScheme>[] = [
  { value: 'arrows', label: 'Arrows' },
  { value: 'wasd', label: 'WASD' },
  { value: 'ijkl', label: 'IJKL' },
  { value: 'numpad', label: 'Numpad' }
]

const OPTION_IDS = ['rally-score', 'rally-speed'] as const

/** Rally's setup screen: its options, each person's keys at a computer, and the CPU's level */
export function useLoadout(mode: RoundMode): GameLoadout {
  const { settings, setSettings } = playerSettings.useSettings()
  const { scoreToWin, ballSpeed, cpuLevel, controlScheme } = settings
  const vsCpu = mode === 'vsCpu'

  const options = useCallback(
    ({ host, accentColor, mutedColor, onAccentColor, dark, ...rest }: LoadoutOptionsProps) => {
      const look = { host, accentColor, mutedColor, onAccentColor, dark }
      return (
        <LoadoutOptions {...rest} host={host} dark={dark} ids={OPTION_IDS}>
          <SectionedDropdown {...look} id='rally-score' icon='trophy-outline' accessibilityLabel='Score to win' title='Score to Win' sections={[{ kind: 'single', id: 'score', options: SCORE_OPTIONS, value: scoreToWin, onChange: (value) => setSettings({ scoreToWin: value }) }]} />
          <SectionedDropdown {...look} id='rally-speed' icon='speedometer-medium' accessibilityLabel='Ball speed' title='Ball Speed' sections={[{ kind: 'single', id: 'speed', options: SPEED_OPTIONS, value: ballSpeed, onChange: (value) => setSettings({ ballSpeed: value }) }]} />
        </LoadoutOptions>
      )
    },
    [scoreToWin, ballSpeed, setSettings]
  )

  const randomize = useCallback(() => setSettings({ scoreToWin: pickRandom(SCORE_OPTIONS), ballSpeed: pickRandom(SPEED_OPTIONS), ...(vsCpu && { cpuLevel: pickRandom(CPU_OPTIONS) }) }), [vsCpu, setSettings])
  const reset = useCallback(() => setSettings({ scoreToWin: DEFAULT_SETTINGS.scoreToWin, ballSpeed: DEFAULT_SETTINGS.ballSpeed, ...(vsCpu && { cpuLevel: DEFAULT_SETTINGS.cpuLevel }) }), [vsCpu, setSettings])

  // Draws nothing on a touch screen. The other seat's keys are listed but can't be picked.
  const seatControl = useCallback<GameLoadout['seatControl']>((seat, host, { seatColor, mutedColor, dark }) => <ControlSchemePicker id={`rally-keys-${seat}`} host={host} value={controlScheme[seat]} onChange={(scheme) => setSettings({ controlScheme: assignSeatScheme(controlScheme, seat, scheme) })} options={KEY_OPTIONS} takenValue={vsCpu ? undefined : controlScheme[otherSeat(seat)]} accentColor={seatColor} mutedColor={mutedColor} dark={dark} />, [controlScheme, vsCpu, setSettings])

  const cpuDifficulty = useMemo(() => ({ value: cpuLevel, options: CPU_OPTIONS, onChange: (value: string) => setSettings({ cpuLevel: value as CpuLevel }) }), [cpuLevel, setSettings])

  return { roundSettings: settings, options, optionIds: OPTION_IDS, randomize, reset, seatControl, cpuDifficulty }
}
