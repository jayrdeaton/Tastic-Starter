import { useAutoPaperTheme } from '@rific/auto-paper'
import { Pressable } from '@rific/feedback-press'
import { useEffect } from 'react'
import { StyleSheet } from 'react-native'
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { usePickedColors } from '@/shared/pickedColors'

const FADE_MS = 160

interface Props {
  on: boolean
  size: number
  label: string
  onPress: () => void
}

/** One light. Its color fades on the UI thread; the press buzzes and clicks through @rific/feedback-press. */
export function Light({ on, size, label, onPress }: Props) {
  const { colors } = useAutoPaperTheme()
  const [off, lit] = [colors.surfaceVariant, usePickedColors().primary]
  const glow = useSharedValue(on ? 1 : 0)
  useEffect(() => {
    glow.set(withTiming(on ? 1 : 0, { duration: FADE_MS }))
  }, [on, glow])
  const style = useAnimatedStyle(() => ({ backgroundColor: interpolateColor(glow.get(), [0, 1], [off, lit]) }), [off, lit])

  return (
    <Pressable onPress={onPress} accessibilityRole='switch' accessibilityLabel={label} aria-checked={on}>
      <Animated.View style={[styles.light, { borderRadius: size * 0.22, height: size, width: size }, style]} />
    </Pressable>
  )
}

const styles = StyleSheet.create({ light: { borderCurve: 'continuous' } })
