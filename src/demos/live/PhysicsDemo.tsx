import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button, SegmentedButtons } from '@rific/feedback-press'
import { distance, normalize, scale, subtract, useGameLoop, type Vec2 } from '@tastic/core'
import { applyFriction, applyGravityWells, type CircleBody, clampSpeed, reflectCircleInRoundedRect, resolveCircleCollision } from '@tastic/physics'
import { useIsFocused } from 'expo-router'
import { useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { GestureDetector, useTapGesture } from 'react-native-gesture-handler'
import Animated, { type SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { DemoText } from './DemoText'

const WIDTH = 280
const HEIGHT = 200
const RADIUS = 16
const CORNER = 24
const BOUNCE = 0.9
const FRICTION = 0.99
const MAX_SPEED = 9
const BOUNDS = { minX: 0, minY: 0, maxX: WIDTH, maxY: HEIGHT }
const CENTER = { x: WIDTH / 2, y: HEIGHT / 2 }
const WELL = { center: CENTER, radius: 100, strength: 0.4 }
const START: readonly [CircleBody, CircleBody] = [
  { position: { x: 50, y: 60 }, velocity: { x: 6, y: 3 } },
  { position: { x: 230, y: 140 }, velocity: { x: -3, y: -2 } }
]

/** Two pucks in a box, on the package's functions alone */
export function PhysicsDemo() {
  const { colors } = useAutoPaperTheme()
  const focused = useIsFocused()
  const [well, setWell] = useState('off')
  const bodies = useRef<readonly [CircleBody, CircleBody]>(START)
  const first = useSharedValue<Vec2>(START[0].position)
  const second = useSharedValue<Vec2>(START[1].position)

  const move = ({ position, velocity }: CircleBody, dt: number): CircleBody => {
    const pulled = well === 'on' ? applyGravityWells(position, velocity, [WELL], dt, { stopThreshold: 0.2, maxSpeed: MAX_SPEED }) : velocity
    const slowed = applyFriction(pulled, FRICTION, dt)
    return reflectCircleInRoundedRect({ x: position.x + slowed.x * dt, y: position.y + slowed.y * dt }, slowed, RADIUS, BOUNDS, CORNER, BOUNCE)
  }

  useGameLoop(
    (dt) => {
      const { a, b } = resolveCircleCollision(move(bodies.current[0], dt), move(bodies.current[1], dt), RADIUS * 2, BOUNCE)
      bodies.current = [a, b]
      first.set(a.position)
      second.set(b.position)
    },
    { enabled: focused }
  )

  // The first puck, at whatever was pressed: harder from farther away
  const sendTo = (target: Vec2) => {
    const [puck, other] = bodies.current
    const push = scale(normalize(subtract(target, puck.position)), distance(target, puck.position) / 12)
    bodies.current = [{ ...puck, velocity: clampSpeed(push, MAX_SPEED) }, other]
  }
  const tap = useTapGesture({ disableReanimated: true, onActivate: ({ x, y }) => sendTo({ x, y }) })

  return (
    <>
      <DemoText>Press anywhere in the box to send the first puck there. The pucks bounce, knock each other away and slow down.</DemoText>
      <GestureDetector gesture={tap}>
        <View style={[styles.box, { backgroundColor: colors.surfaceVariant }]}>
          {well === 'on' && <View style={[styles.well, { borderColor: colors.outline }]} />}
          <Puck position={first} color={colors.primary} />
          <Puck position={second} color={colors.secondary} />
        </View>
      </GestureDetector>
      <SegmentedButtons
        value={well}
        onValueChange={(value) => setWell(String(value))}
        buttons={[
          { value: 'off', label: 'Flat' },
          { value: 'on', label: 'Gravity Well' }
        ]}
      />
      <Button mode='contained-tonal' icon='arrow-top-right' onPress={() => sendTo(bodies.current[1].position)}>
        Hit the Other Puck
      </Button>
    </>
  )
}

function Puck({ position, color }: { position: SharedValue<Vec2>; color: string }) {
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: position.get().x - RADIUS }, { translateY: position.get().y - RADIUS }] }))
  return <Animated.View style={[styles.puck, { backgroundColor: color }, style]} />
}

const styles = StyleSheet.create({
  box: { alignSelf: 'center', borderRadius: CORNER, height: HEIGHT, overflow: 'hidden', width: WIDTH },
  puck: { borderRadius: RADIUS, height: RADIUS * 2, left: 0, position: 'absolute', top: 0, width: RADIUS * 2 },
  well: { borderRadius: WELL.radius, borderStyle: 'dashed', borderWidth: 1, height: WELL.radius * 2, left: CENTER.x - WELL.radius, position: 'absolute', top: CENTER.y - WELL.radius, width: WELL.radius * 2 }
})
