import { getContrastColor, useAutoPaperTheme } from '@rific/auto-paper'
import { Pressable, SegmentedButtons } from '@rific/feedback-press'
import { DualZoneLayout, FourZoneLayout, useDualZoneLayout } from '@tastic/split-screen'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { usePickedColors } from '@/shared/pickedColors'

import { DemoText } from './DemoText'

type Seats = 'faceToFace' | 'sideBySide' | 'four'
type Seat = 1 | 2 | 3 | 4

/** Both ways of seating two players, and four. A game takes the seating from core's useOrientationState; here it's picked. */
export function SplitScreenDemo() {
  const { colors } = useAutoPaperTheme()
  const picked = usePickedColors()
  const [seats, setSeats] = useState<Seats>('faceToFace')
  const [points, setPoints] = useState({ 1: 0, 2: 0, 3: 0, 4: 0 })
  const layout = useDualZoneLayout(seats === 'sideBySide' ? 'sideBySide' : 'faceToFace', false, true)
  const zone = (seat: Seat, color: string) => <Zone name={`Player ${seat}`} points={points[seat]} color={color} onPress={() => setPoints((before) => ({ ...before, [seat]: before[seat] + 1 }))} />
  const zones = { p1: zone(1, picked.primary), p2: zone(2, picked.secondary) }
  const shared = (
    <Text variant='labelLarge' style={[styles.shared, { color: colors.onSurface }]}>
      First to 7
    </Text>
  )
  return (
    <>
      <DemoText>Press a side to score. In a game the shape of the window picks the seating.</DemoText>
      <SegmentedButtons
        value={seats}
        onValueChange={(value) => setSeats(value as Seats)}
        buttons={[
          { value: 'faceToFace', label: 'Facing' },
          { value: 'sideBySide', label: 'Beside' },
          { value: 'four', label: 'Four' }
        ]}
      />
      {/* A phone's shape, or a window's: side by side is for one that's wider than it is tall */}
      <View style={[styles.screen, seats === 'sideBySide' ? styles.wide : styles.tall, { borderColor: colors.outline }]}>{seats === 'four' ? <FourZoneLayout playerCount={4} {...zones} p3={zone(3, picked.tertiary)} p4={zone(4, colors.outline)} shared={shared} /> : <DualZoneLayout {...layout} sideBySideGap={12} {...zones} shared={shared} />}</View>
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
  screen: { alignSelf: 'center', borderRadius: 24, borderWidth: 1, padding: 12, width: 288 },
  shared: { textAlign: 'center' },
  tall: { height: 340 },
  wide: { height: 190 },
  zone: { alignItems: 'center', borderRadius: 12, minWidth: 124, paddingVertical: 16 }
})
