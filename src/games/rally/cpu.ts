import { BALL_RADIUS, COURT, paddleY, type RallyState } from './engine'

export type CpuLevel = 'easy' | 'medium' | 'hard'

// How fast its paddle goes, and how far off the ball can be (as a share of the court) for it to see where it's headed. Picked by playing each
// against someone who never misses, for ten minutes: about 6, 13 and 40 hits a rally before the CPU does.
const LEVELS: Record<CpuLevel, { speed: number; sight: number }> = {
  easy: { speed: 1.6, sight: 0.35 },
  medium: { speed: 2.2, sight: 0.45 },
  hard: { speed: 2.6, sight: 0.7 }
}

export const cpuSpeed = (level: CpuLevel): number => LEVELS[level].speed

// Where the ball crosses a line, with its bounces off the walls folded in
function crossingX({ x, y, vx, vy }: RallyState['ball'], lineY: number): number {
  const [low, high] = [BALL_RADIUS, COURT.width - BALL_RADIUS]
  const span = high - low
  const raw = x + (vx * (lineY - y)) / vy - low
  const folded = ((raw % (span * 2)) + span * 2) % (span * 2)
  return low + (folded > span ? span * 2 - folded : folded)
}

/** Where the CPU, player 2 at the top, sends its paddle: to the ball once it sees it coming, else back to the middle */
export function cpuTarget({ ball }: RallyState, level: CpuLevel): number {
  const line = paddleY(2)
  const seen = ball.vy < 0 && ball.y > line && ball.y - line < COURT.height * LEVELS[level].sight
  return seen ? crossingX(ball, line) : COURT.width / 2
}
