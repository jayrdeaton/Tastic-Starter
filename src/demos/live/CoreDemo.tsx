import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button, SegmentedButtons } from '@rific/feedback-press'
import { useGameLoop } from '@tastic/core'
import { useIsFocused } from 'expo-router'
import { useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { DemoText } from './DemoText'

const WIDTH = 280
const DOT = 32

/** A dot moved by useGameLoop */
export function CoreDemo() {
  const { colors } = useAutoPaperTheme()
  const focused = useIsFocused()
  const [running, setRunning] = useState(true)
  const [speed, setSpeed] = useState('2')
  const x = useSharedValue(0)
  const heading = useRef(1)

  useGameLoop(
    (dt) => {
      const next = x.get() + heading.current * Number(speed) * dt
      if (next < 0) heading.current = 1
      if (next > WIDTH - DOT) heading.current = -1
      x.set(Math.min(Math.max(next, 0), WIDTH - DOT))
    },
    { enabled: running && focused }
  )
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }))

  return (
    <>
      <DemoText>useGameLoop moves the dot each frame, by its speed times the time that passed. It crosses in the same time on any screen.</DemoText>
      <View style={[styles.track, { backgroundColor: colors.surfaceVariant }]}>
        <Animated.View style={[styles.dot, { backgroundColor: colors.primary }, style]} />
      </View>
      <SegmentedButtons
        value={speed}
        onValueChange={(value) => setSpeed(String(value))}
        buttons={[
          { value: '1', label: 'Slow' },
          { value: '2', label: 'Medium' },
          { value: '5', label: 'Fast' }
        ]}
      />
      <Button mode='contained-tonal' icon={running ? 'pause' : 'play'} onPress={() => setRunning(!running)}>
        {running ? 'Pause' : 'Resume'}
      </Button>
    </>
  )
}

const styles = StyleSheet.create({
  dot: { borderRadius: DOT / 2, height: DOT, width: DOT },
  track: { alignSelf: 'center', borderRadius: DOT / 2, overflow: 'hidden', width: WIDTH }
})
