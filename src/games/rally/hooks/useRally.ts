import { useGameLoop } from '@tastic/core'
import type { KeyScheme } from '@tastic/input'
import type { Seat } from '@tastic/shell'
import { useCallback, useRef, useState } from 'react'
import { useSharedValue } from 'react-native-reanimated'

import { type CpuLevel, cpuSpeed, cpuTarget } from '../cpu'
import { COURT, PADDLE_SPEED, type RallyRules, type RallyState, startRally, stepRally } from '../engine'
import { useHeldKeys } from './useHeldKeys'

interface Options {
  rules: RallyRules
  /** The CPU's level in seat 2, or null when a person has it */
  cpuLevel: CpuLevel | null
  seats: readonly Seat[]
  schemes: Record<Seat, KeyScheme>
  paused: boolean
}

// What the screen draws with React. The rest moves every frame, in shared values.
const toView = ({ scores, winner, bounces, longestRally, wait }: RallyState) => ({ scores, winner, bounces, longestRally, serving: wait > 0 })
type RallyView = ReturnType<typeof toView>

/** Runs a match. The state is kept in a ref and stepped once a frame, and React hears of it only when a score, a bounce or a serve changes. */
export function useRally({ rules, cpuLevel, seats, schemes, paused }: Options) {
  const state = useRef<RallyState>(null)
  const targets = useRef<Record<Seat, number>>({ 1: COURT.width / 2, 2: COURT.width / 2 })
  const steering = useRef<Record<Seat, boolean>>({ 1: false, 2: false })
  const [view, setView] = useState<RallyView>(() => toView(startRally()))

  const ballX = useSharedValue(COURT.width / 2)
  const ballY = useSharedValue(COURT.height / 2)
  const paddle1 = useSharedValue(COURT.width / 2)
  const paddle2 = useSharedValue(COURT.width / 2)

  const running = !paused && view.winner === null
  const heldDirection = useHeldKeys(running, seats, schemes)

  const show = useCallback(
    (next: RallyState) => {
      state.current = next
      ballX.set(next.ball.x)
      ballY.set(next.ball.y)
      paddle1.set(next.paddles[1])
      paddle2.set(next.paddles[2])
      setView((before) => {
        const after = toView(next)
        const same = before.scores === after.scores && before.winner === after.winner && before.bounces === after.bounces && before.serving === after.serving
        return same ? before : after
      })
    },
    [ballX, ballY, paddle1, paddle2]
  )

  useGameLoop(
    (dt) => {
      const current = state.current ?? startRally()
      const to = targets.current
      for (const seat of seats) {
        const direction = heldDirection(seat)
        if (direction !== 0) to[seat] = direction < 0 ? 0 : COURT.width
        // Letting go of a key stops the paddle where it is
        else if (steering.current[seat]) to[seat] = current.paddles[seat]
        steering.current[seat] = direction !== 0
      }
      if (cpuLevel) to[2] = cpuTarget(current, cpuLevel)
      show(stepRally(current, to, { 1: PADDLE_SPEED, 2: cpuLevel ? cpuSpeed(cpuLevel) : PADDLE_SPEED }, rules, dt))
    },
    { enabled: running }
  )

  /** Sends a paddle to a place on the court */
  const slideTo = useCallback((seat: Seat, x: number) => {
    targets.current[seat] = x
  }, [])

  const restart = useCallback(() => {
    targets.current = { 1: COURT.width / 2, 2: COURT.width / 2 }
    show(startRally())
  }, [show])

  return { ...view, ballX, ballY, paddle1, paddle2, slideTo, restart }
}
