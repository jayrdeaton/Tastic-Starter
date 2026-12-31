import { useAutoPaperTheme } from '@rific/auto-paper'
import type { Vec2 } from '@tastic/core'
import { computeAimVector, type Direction, resolveSchemeDirection, resolveSwipeDirection } from '@tastic/input'
import { useEffect, useState } from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import { GestureDetector, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler'
import { Icon, Text } from 'react-native-paper'

import { DemoText } from './DemoText'

const MIN_SWIPE = 24
const FULL_POWER = 120

const NAMES: Record<Direction, string> = { up: 'Up', down: 'Down', left: 'Left', right: 'Right' }

interface Move {
  direction: Direction | null
  detail: string
}

/** A pad that says what a swipe, a tap or a key came out as */
export function InputDemo() {
  const { colors } = useAutoPaperTheme()
  const [move, setMove] = useState<Move>({ direction: null, detail: 'Nothing yet' })

  useEffect(() => {
    if (Platform.OS !== 'web') return
    const onKey = (event: KeyboardEvent) => {
      const direction = resolveSchemeDirection(event, 'wasd')
      if (direction) setMove({ direction, detail: `${NAMES[direction]}, from the ${event.key.toUpperCase()} key` })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const read = (drag: Vec2) => {
    const direction = resolveSwipeDirection(drag, MIN_SWIPE)
    const { power } = computeAimVector(drag, FULL_POWER, 500)
    setMove({ direction, detail: direction ? `${NAMES[direction]}, at ${Math.round(power * 100)}% power` : 'Too short to be a swipe' })
  }
  const pan = usePanGesture({ disableReanimated: true, minDistance: 2, onUpdate: ({ translationX, translationY }) => read({ x: translationX, y: translationY }) })
  const tap = useTapGesture({ disableReanimated: true, onActivate: () => setMove({ direction: null, detail: 'A tap' }) })
  const gesture = useExclusiveGestures(pan, tap)

  return (
    <>
      <DemoText>{Platform.OS === 'web' ? 'Drag across the pad, tap it, or press W, A, S or D.' : 'Drag across the pad, or tap it.'}</DemoText>
      <GestureDetector gesture={gesture}>
        <View style={[styles.pad, { backgroundColor: colors.surfaceVariant }]}>
          <Icon source={move.direction ? `arrow-${move.direction}-bold` : 'gesture-tap'} size={72} color={move.direction ? colors.primary : colors.outline} />
          <Text variant='titleMedium' accessibilityLiveRegion='polite' style={{ color: colors.onSurfaceVariant }}>
            {move.detail}
          </Text>
        </View>
      </GestureDetector>
    </>
  )
}

const styles = StyleSheet.create({ pad: { alignItems: 'center', borderRadius: 16, gap: 8, height: 200, justifyContent: 'center' } })
