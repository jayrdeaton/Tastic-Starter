import { SectionedDropdown } from '@tastic/hud'
import type { MenuOption } from '@tastic/hud/lobby'
import type { GameLoadout, LoadoutOptionsProps } from '@tastic/shell'
import { useCallback } from 'react'

import { LoadoutOptions, pickRandom } from '@/shared/LoadoutOptions'

import type { Scramble, Size } from './engine'
import { DEFAULT_SETTINGS, playerSettings } from './settings'

const SIZE_OPTIONS: MenuOption<Size>[] = [
  { value: 3, label: '3 by 3', icon: 'numeric-3-box-outline' },
  { value: 4, label: '4 by 4', icon: 'numeric-4-box-outline' },
  { value: 5, label: '5 by 5', icon: 'numeric-5-box-outline' }
]

const SCRAMBLE_OPTIONS: MenuOption<Scramble>[] = [
  { value: 'light', label: 'Easy', description: 'A few presses from dark', icon: 'lightbulb-on-30' },
  { value: 'heavy', label: 'Hard', description: 'Twice as many', icon: 'lightbulb-on' }
]

const OPTION_IDS = ['lights-size', 'lights-scramble'] as const

// One player, so there's no control to pick for a seat
const noControl = () => undefined

/** Lights' setup screen: the shell draws it, this says what's on it */
export function useLoadout(): GameLoadout {
  const { settings, setSettings } = playerSettings.useSettings()
  const { size, scramble } = settings

  const options = useCallback(
    ({ host, accentColor, mutedColor, onAccentColor, dark, ...rest }: LoadoutOptionsProps) => {
      const look = { host, accentColor, mutedColor, onAccentColor, dark }
      return (
        <LoadoutOptions {...rest} host={host} dark={dark} ids={OPTION_IDS}>
          <SectionedDropdown {...look} id='lights-size' icon='grid' accessibilityLabel='Board size' title='Board Size' sections={[{ kind: 'single', id: 'size', options: SIZE_OPTIONS, value: size, onChange: (value) => setSettings({ size: value }) }]} />
          <SectionedDropdown {...look} id='lights-scramble' icon='lightbulb-on-outline' accessibilityLabel='Difficulty' title='Difficulty' sections={[{ kind: 'single', id: 'scramble', options: SCRAMBLE_OPTIONS, value: scramble, onChange: (value) => setSettings({ scramble: value }) }]} />
        </LoadoutOptions>
      )
    },
    [size, scramble, setSettings]
  )
  const randomize = useCallback(() => setSettings({ size: pickRandom(SIZE_OPTIONS), scramble: pickRandom(SCRAMBLE_OPTIONS) }), [setSettings])
  const reset = useCallback(() => setSettings({ size: DEFAULT_SETTINGS.size, scramble: DEFAULT_SETTINGS.scramble }), [setSettings])

  return { roundSettings: settings, options, optionIds: OPTION_IDS, randomize, reset, seatControl: noControl }
}
