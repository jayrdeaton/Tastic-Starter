import { clamp } from '@tastic/core/math'
import { circleVsRect, clampSpeed, reflectAxis } from '@tastic/physics'
import type { Seat } from '@tastic/shell'

// Rally: a ball and two paddles, player 1's at the bottom and player 2's at the top. Miss it and the other player scores.
//
// The court has a size of its own, and the board scales it to fit the screen, so play is the same on every device. A plain step function with
// no React, so the rules can be tested on their own.

export const COURT = { width: 360, height: 560 }
export const PADDLE = { width: 84, height: 14 }
// From a paddle's middle to the end of the court behind it
export const PADDLE_INSET = 40
export const BALL_RADIUS = 9

// Speeds are per frame, at 60 a second
export const PADDLE_SPEED = 16
export const START_SPEED = { slow: 3.4, normal: 4.4, fast: 5.6 }
export type BallSpeed = keyof typeof START_SPEED
const MOST_SPEED = 11
const SPEED_UP = 1.05
// How far from straight ahead the ball leaves a paddle's end, and the most it's served at
const MOST_ANGLE = Math.PI / 3
const SERVE_ANGLE = Math.PI / 7
const SERVE_WAIT = 50

export interface RallyRules {
  scoreToWin: number
  ballSpeed: BallSpeed
}

export interface RallyState {
  ball: { x: number; y: number; vx: number; vy: number }
  /** The middle of each paddle */
  paddles: Record<Seat, number>
  scores: Record<Seat, number>
  /** Frames until the ball is served */
  wait: number
  /** Who the next serve goes to */
  servedTo: Seat
  /** Hits in this rally, and the most in one this match */
  hits: number
  longestRally: number
  /** Counts every bounce, off a paddle or a wall, for the sounds */
  bounces: number
  winner: Seat | null
}

const CENTER = { x: COURT.width / 2, y: COURT.height / 2 }

export const paddleY = (seat: Seat): number => (seat === 1 ? COURT.height - PADDLE_INSET : PADDLE_INSET)
export const otherSeat = (seat: Seat): Seat => (seat === 1 ? 2 : 1)
/** Which way is forward: player 1 plays up the court, player 2 down it */
const forward = (seat: Seat): 1 | -1 => (seat === 1 ? -1 : 1)

export const startRally = (servedTo: Seat = 1): RallyState => ({
  ball: { ...CENTER, vx: 0, vy: 0 },
  paddles: { 1: CENTER.x, 2: CENTER.x },
  scores: { 1: 0, 2: 0 },
  wait: SERVE_WAIT,
  servedTo,
  hits: 0,
  longestRally: 0,
  bounces: 0,
  winner: null
})

const velocity = (speed: number, angle: number, direction: 1 | -1) => ({ vx: speed * Math.sin(angle), vy: direction * speed * Math.cos(angle) })

const slide = (from: number, to: number, most: number): number => clamp(from + clamp(to - from, -most, most), PADDLE.width / 2, COURT.width - PADDLE.width / 2)

// A paddle sends the ball back at an angle set by where it hit: straight from the middle, sharpest from the ends
function hitPaddle(state: RallyState, seat: Seat): RallyState {
  const { ball, paddles } = state
  const y = paddleY(seat)
  const coming = Math.sign(ball.vy) === -forward(seat)
  const { hit } = circleVsRect({ position: ball, radius: BALL_RADIUS }, { x: paddles[seat] - PADDLE.width / 2, y: y - PADDLE.height / 2, width: PADDLE.width, height: PADDLE.height })
  if (!coming || !hit) return state
  const offset = clamp((ball.x - paddles[seat]) / (PADDLE.width / 2), -1, 1)
  const { x: vx, y: vy } = clampSpeed({ x: ball.vx, y: ball.vy }, MOST_SPEED)
  const speed = Math.min(MOST_SPEED, Math.hypot(vx, vy) * SPEED_UP)
  const hits = state.hits + 1
  return {
    ...state,
    ball: { x: ball.x, y: y + forward(seat) * (PADDLE.height / 2 + BALL_RADIUS), ...velocity(speed, offset * MOST_ANGLE, forward(seat)) },
    hits,
    longestRally: Math.max(state.longestRally, hits),
    bounces: state.bounces + 1
  }
}

function score(state: RallyState, seat: Seat, { scoreToWin }: RallyRules): RallyState {
  const scores = { ...state.scores, [seat]: state.scores[seat] + 1 }
  // Whoever missed gets the next serve
  return { ...state, ball: { ...CENTER, vx: 0, vy: 0 }, scores, wait: SERVE_WAIT, servedTo: otherSeat(seat), hits: 0, winner: scores[seat] >= scoreToWin ? seat : null }
}

function stepOnce(state: RallyState, targets: Record<Seat, number>, speeds: Record<Seat, number>, rules: RallyRules, dt: number, random: () => number): RallyState {
  const paddles = { 1: slide(state.paddles[1], targets[1], speeds[1] * dt), 2: slide(state.paddles[2], targets[2], speeds[2] * dt) }
  if (state.wait > 0) {
    const wait = Math.max(0, state.wait - dt)
    if (wait > 0) return { ...state, paddles, wait }
    const angle = (random() * 2 - 1) * SERVE_ANGLE
    return { ...state, paddles, wait, ball: { ...CENTER, ...velocity(START_SPEED[rules.ballSpeed], angle, state.servedTo === 1 ? 1 : -1) } }
  }
  const { ball } = state
  const wall = reflectAxis(ball.x + ball.vx * dt, ball.vx, BALL_RADIUS, COURT.width - BALL_RADIUS, 1)
  const moved = { ...state, paddles, ball: { ...ball, x: wall.value, vx: wall.velocity, y: ball.y + ball.vy * dt }, bounces: state.bounces + (wall.bounced ? 1 : 0) }
  if (moved.ball.y < -BALL_RADIUS) return score(moved, 1, rules)
  if (moved.ball.y > COURT.height + BALL_RADIUS) return score(moved, 2, rules)
  return hitPaddle(hitPaddle(moved, 1), 2)
}

/** Moves the match on by `dt` frames: `targets` is where each paddle is headed, and `speeds` how fast each can go */
export function stepRally(state: RallyState, targets: Record<Seat, number>, speeds: Record<Seat, number>, rules: RallyRules, dt: number, random: () => number = Math.random): RallyState {
  let next = state
  // A frame at a time at most, so a slow device can't step the ball through a paddle
  for (let left = dt; left > 0 && next.winner === null; left -= 1) next = stepOnce(next, targets, speeds, rules, Math.min(1, left), random)
  return next
}
