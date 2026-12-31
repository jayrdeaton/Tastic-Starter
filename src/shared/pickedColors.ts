import { getTriadicPalette, type TriadicPalette, useThemeSettings } from '@rific/auto-paper'

/**
 * The players' colors as they picked them: seat 1's, seat 2's and the third the theme makes from both. For what's filled with one (a
 * paddle, a light, a puck). The theme's own `primary` and `secondary` are for text: `src/pack.ts`' `paletteTone` darkens a pale one in
 * light mode so it reads, which turns yellow brown.
 */
export function usePickedColors(): TriadicPalette {
  const { color } = useThemeSettings().settings
  return typeof color === 'string' ? getTriadicPalette(color) : color
}
