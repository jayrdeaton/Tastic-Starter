import { defaultThemeSettings, getContrastRatio, Provider, type ThemeSettings, useAutoPaperTheme } from '@rific/auto-paper'
import { type DialogAccent, useDialogAccent } from '@rific/dialogs'
import { render } from '@testing-library/react-native'
import { useEffect } from 'react'

import { pack } from '@/pack'
import { PackProviders } from '@/providers'
import { usePickedColors } from '@/shared/pickedColors'

const YELLOW = '#fdd835'
const RED = '#f44336'

let seen: { picked: string; text: string; surface: string; accent: DialogAccent }
function Probe() {
  const { colors } = useAutoPaperTheme()
  const now = { picked: usePickedColors().primary, text: colors.primary, surface: colors.surface, accent: useDialogAccent() }
  useEffect(() => {
    seen = now
  })
  return null
}

const drawn = async (appearance: ThemeSettings['appearance']) => {
  await render(
    <Provider initialValue={{ ...defaultThemeSettings, ...pack.seatTheme!({ 1: YELLOW, 2: RED }, appearance === 'dark'), appearance }} paletteTone={pack.paletteTone}>
      <PackProviders>
        <Probe />
      </PackProviders>
    </Provider>
  )
  return seen
}

describe('a yellow player', () => {
  it('in light mode has text that reads, and their own yellow on what is filled and on every dialog', async () => {
    const { picked, text, surface, accent } = await drawn('light')
    expect(getContrastRatio(text, surface)).toBeGreaterThanOrEqual(4.5)
    expect([picked, accent.fill]).toEqual([YELLOW, YELLOW])
  })

  it('in dark mode is yellow throughout, which reads there as it is', async () => {
    const { picked, text, accent } = await drawn('dark')
    expect([picked, text, accent.fill]).toEqual([YELLOW, YELLOW, YELLOW])
  })
})

// Without a seatTheme the shell reads the seats' colors back from the theme, and would save the darker shade as the player's pick
it("keeps the seats' colors apart from the theme's shades of them", () => {
  expect(pack.paletteTone).toBeDefined()
  expect(pack.seatTheme!({ 1: YELLOW, 2: RED }, false).color).toMatchObject({ primary: YELLOW, secondary: RED })
})
