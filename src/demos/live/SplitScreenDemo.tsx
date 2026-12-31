import { getContrastColor, useAutoPaperTheme } from '@rific/auto-paper'
import { Pressable, SegmentedButtons } from '@rific/feedback-press'
import type { OrientationMode } from '@tastic/core'
import { DualZoneLayout, useDualZoneLayout } from '@tastic/split-screen'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { DemoText } from './DemoText'

/** Both ways of seating two players. A game takes the seating from core's useOrientationState; here it's picked. */
export function SplitScreenDemo() {
  const { colors } = useAutoPaperTheme()
  const [mode, setMode] = useState<OrientationMode>('faceToFace')
  const [points, setPoints] = useState({ one: 0, two: 0 })
  const layout = useDualZoneLayout(mode, false, true)
  return (
    <>
      <DemoText>Press a side to score. In a game the shape of the window picks the seating.</DemoText>
      <SegmentedButtons
        value={mode}
        onValueChange={(value) => setMode(value as OrientationMode)}
        buttons={[
          { value: 'faceToFace', label: 'Face to Face' },
          { value: 'sideBySide', label: 'Side by Side' }
        ]}
      />
      <View style={[styles.screen, { borderColor: colors.outline }]}>
        <DualZoneLayout
          {...layout}
          sideBySideGap={12}
          p1={<Zone name='Player 1' points={points.one} color={colors.primary} onPress={() => setPoints((before) => ({ ...before, one: before.one + 1 }))} />}
          p2={<Zone name='Player 2' points={points.two} color={colors.secondary} onPress={() => setPoints((before) => ({ ...before, two: before.two + 1 }))} />}
          shared={
            <Text variant='labelLarge' style={[styles.shared, { color: colors.onSurface }]}>
              First to 7
            </Text>
          }
        />
      </View>
    </>
  )
}

function Zone({ name, points, color, onPress }: { name: string; points: number; color: string; onPress: () => void }) {
  const ink = getContrastColor(color)
  return (
    <Pressable onPress={onPress} accessibilityRole='button' accessibilityLabel={`${name}: ${points}`} style={[styles.zone, { backgroundColor: color }]}>
      <Text variant='labelLarge' style={{ color: ink }}>
        {name}
      </Text>
      <Text variant='displaySmall' style={{ color: ink }}>
        {points}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  screen: { alignSelf: 'center', borderRadius: 24, borderWidth: 1, height: 340, padding: 12, width: 288 },
  shared: { textAlign: 'center' },
  zone: { alignItems: 'center', borderRadius: 12, minWidth: 124, paddingVertical: 16 }
})
