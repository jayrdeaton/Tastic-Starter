import { type CpuLevel, cpuSpeed, cpuTarget } from '@/games/rally/cpu'
import { BALL_RADIUS, COURT, PADDLE, PADDLE_SPEED, paddleY, type RallyRules, type RallyState, startRally, stepRally } from '@/games/rally/engine'
import { applyMatch, DEFAULT_STATS, isValidStats } from '@/games/rally/stats'

const RULES: RallyRules = { scoreToWin: 3, ballSpeed: 'normal' }
const SPEEDS = { 1: PADDLE_SPEED, 2: PADDLE_SPEED }
const MIDDLE = { 1: COURT.width / 2, 2: COURT.width / 2 }

function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const inPlay = (ball: RallyState['ball'], paddles = MIDDLE): RallyState => ({ ...startRally(), wait: 0, ball, paddles })
const run = (state: RallyState, frames: number, targets = MIDDLE, rules = RULES) => Array.from({ length: frames }).reduce<RallyState>((now) => stepRally(now, targets, SPEEDS, rules, 1), state)

describe('the ball', () => {
  it('waits in the middle, then goes to whoever is served', () => {
    const waiting = run(startRally(2), 10)
    expect(waiting.ball).toMatchObject({ x: COURT.width / 2, y: COURT.height / 2, vy: 0 })
    expect(run(startRally(2), 60).ball.vy).toBeLessThan(0)
    expect(run(startRally(1), 60).ball.vy).toBeGreaterThan(0)
  })

  it('comes off the walls', () => {
    const after = run(inPlay({ x: BALL_RADIUS + 2, y: 200, vx: -5, vy: 1 }), 1)
    expect(after.ball.vx).toBe(5)
    expect(after.ball.x).toBeGreaterThanOrEqual(BALL_RADIUS)
    expect(after.bounces).toBe(1)
  })

  it('goes straight off the middle of a paddle, wide off its ends, and faster each time', () => {
    const y = paddleY(1) - PADDLE.height / 2 - BALL_RADIUS - 2
    const straight = run(inPlay({ x: COURT.width / 2, y, vx: 0, vy: 5 }), 1)
    expect(straight.ball.vx).toBeCloseTo(0)
    expect(straight.ball.vy).toBeLessThan(-5)
    expect(straight).toMatchObject({ hits: 1, longestRally: 1 })

    const right = run(inPlay({ x: COURT.width / 2 + PADDLE.width / 2, y, vx: 0, vy: 5 }), 1)
    expect(right.ball.vx).toBeGreaterThan(3)
  })

  it("can't step through a paddle on a slow frame", () => {
    const state = inPlay({ x: COURT.width / 2, y: paddleY(1) - 30, vx: 0, vy: 11 })
    expect(stepRally(state, MIDDLE, SPEEDS, RULES, 2.5).hits + stepRally(stepRally(state, MIDDLE, SPEEDS, RULES, 2.5), MIDDLE, SPEEDS, RULES, 2.5).hits).toBeGreaterThan(0)
  })
})

describe('scoring', () => {
  const missed = inPlay({ x: 30, y: paddleY(1) + 20, vx: 0, vy: 8 }, { 1: 300, 2: 180 })

  it('gives the point to the other player, and the next serve to whoever missed', () => {
    const after = run(missed, 10, { 1: 300, 2: 180 })
    expect(after).toMatchObject({ scores: { 1: 0, 2: 1 }, servedTo: 1, hits: 0, winner: null })
  })

  it('ends the match at the score to win, and nothing moves after', () => {
    const over = run({ ...missed, scores: { 1: 0, 2: 2 } }, 10, { 1: 300, 2: 180 })
    expect(over).toMatchObject({ scores: { 1: 0, 2: 3 }, winner: 2 })
    expect(run(over, 30)).toBe(over)
  })
})

describe('a paddle', () => {
  it('slides no faster than it can, and stays on the court', () => {
    const start = startRally()
    expect(run(start, 1, { 1: 0, 2: 180 }).paddles[1]).toBe(COURT.width / 2 - PADDLE_SPEED)
    expect(run(start, 40, { 1: -500, 2: 900 }).paddles).toEqual({ 1: PADDLE.width / 2, 2: COURT.width - PADDLE.width / 2 })
  })
})

describe('the CPU', () => {
  // Points it gives up in five minutes of play against someone who never misses and aims anywhere
  function conceded(level: CpuLevel): number {
    const random = seeded(4271)
    const rules = { ...RULES, scoreToWin: Infinity }
    let state = startRally()
    let aim = 0
    for (let frame = 0; frame < 60 * 60 * 5; frame++) {
      const before = state.hits
      state = stepRally(state, { 1: state.ball.x + aim, 2: cpuTarget(state, level) }, { 1: 100, 2: cpuSpeed(level) }, rules, 1, random)
      if (state.hits !== before) aim = (random() * 2 - 1) * (PADDLE.width / 2)
    }
    return state.scores[1]
  }

  it('misses less at each level, and still can be beaten on Hard', () => {
    const [easy, medium, hard] = (['easy', 'medium', 'hard'] as const).map(conceded)
    expect(easy).toBeGreaterThan(medium)
    expect(medium).toBeGreaterThan(hard)
    expect(hard).toBeGreaterThan(0)
  })
})

describe('the records', () => {
  it('count a match once on the device and on each player who has a profile', () => {
    const stats = applyMatch(DEFAULT_STATS, { winner: 2, longestRally: 14, cpuLevel: null }, { 1: 'ann', 2: 'bo' })
    expect(stats).toMatchObject({ matches: 1, longestRally: 14, beaten: {} })
    expect(stats.profiles).toEqual({ ann: { matches: 1, longestRally: 14, beaten: {} }, bo: { matches: 1, longestRally: 14, beaten: {} } })
    expect(isValidStats(stats)).toBe(true)
  })

  it('count a win only against the CPU, at its level', () => {
    const won = applyMatch(DEFAULT_STATS, { winner: 1, longestRally: 3, cpuLevel: 'hard' }, {})
    expect(won.beaten).toEqual({ hard: 1 })
    expect(applyMatch(won, { winner: 2, longestRally: 3, cpuLevel: 'hard' }, {}).beaten).toEqual({ hard: 1 })
  })
})
