import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler'

interface Props {
  enabled: boolean
  /** Follow the mouse without a press: for one person at a computer, since two would share it */
  followsMouse: boolean
  /** Where a finger or the mouse is across the zone, in points */
  onSlide: (x: number) => void
  label: string
  children?: ReactNode
}

/** A player's part of the screen: their paddle follows a finger anywhere on it, or a drag of the mouse. Each player has their own, so two
 *  fingers at once are two paddles. */
export function PaddleZone({ enabled, followsMouse, onSlide, label, children }: Props) {
  // Plain JS callbacks: the match runs on the JS thread
  const pan = usePanGesture({ disableReanimated: true, enabled, maxPointers: 1, minDistance: 0, onBegin: ({ x }) => onSlide(x), onUpdate: ({ x }) => onSlide(x) })
  const hover = enabled && followsMouse ? { onPointerMove: (event: { nativeEvent: { offsetX: number } }) => onSlide(event.nativeEvent.offsetX) } : {}
  return (
    <GestureDetector gesture={pan}>
      <View collapsable={false} accessible accessibilityLabel={label} style={styles.zone} {...hover}>
        {children}
      </View>
    </GestureDetector>
  )
}

const styles = StyleSheet.create({ zone: { flex: 1 } })
