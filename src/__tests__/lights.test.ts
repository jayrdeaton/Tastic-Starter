import { deal, flippedBy, isSolved, type LightsState, press, type Scramble, SIZES } from '@/games/lights/engine'
import { ACHIEVEMENT_CATALOG, applySolved, DEFAULT_STATS, isValidStats } from '@/games/lights/stats'

// A steady stand-in for Math.random, so a failure can be run again
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const board = (lit: string): LightsState => ({ size: 3, lit: [...lit].map((cell) => cell === '1'), moves: 0 })
const draw = ({ lit }: LightsState) => lit.map((on) => (on ? '1' : '0')).join('')

describe('the board', () => {
  it('flips a light with the ones beside, above and below it', () => {
    expect(draw(press(board('000000000'.replace(/0$/, '1')), 4))).toBe('010111011')
  })

  it('stops at the edges, without going round to the next row', () => {
    expect(flippedBy(2, 3).sort()).toEqual([1, 2, 5])
    expect(flippedBy(3, 3).sort()).toEqual([0, 3, 4, 6])
  })

  it('counts presses, and none once every light is off', () => {
    const solved = press(board('010111010'), 4)
    expect(isSolved(solved)).toBe(true)
    expect(solved.moves).toBe(1)
    expect(press(solved, 0)).toBe(solved)
  })
})

describe('a new puzzle', () => {
  // Pressing order never matters and a second press undoes the first, so trying each light on or off in the first row and then chasing the
  // rest down finds a solution whenever there is one
  function canSolve({ size, lit }: LightsState): boolean {
    for (let first = 0; first < 2 ** size; first++) {
      let state: boolean[] = [...lit]
      const flip = (index: number) => {
        const flipped = flippedBy(index, size)
        state = state.map((on, i) => on !== flipped.includes(i))
      }
      for (let i = 0; i < size; i++) if (first & (1 << i)) flip(i)
      for (let i = size; i < size * size; i++) if (state[i - size]) flip(i)
      if (state.every((on) => !on)) return true
    }
    return false
  }

  it.each(SIZES.flatMap((size) => (['light', 'heavy'] as Scramble[]).map((scramble) => [size, scramble] as const)))('is never solved already, and can always be, at %i (%s)', (size, scramble) => {
    const random = seeded(size * 7919)
    for (let i = 0; i < 100; i++) {
      const state = deal(size, scramble, random)
      expect(state.lit).toHaveLength(size * size)
      expect(isSolved(state)).toBe(false)
      expect(canSolve(state)).toBe(true)
    }
  })
})

describe('the records', () => {
  it('keep the fewest presses at each size, on the device and the profile that played', () => {
    const first = applySolved(DEFAULT_STATS, { size: 3, moves: 9 }, 'ann')
    const both = applySolved(applySolved(first, { size: 3, moves: 5 }, null), { size: 4, moves: 12 }, 'ann')

    expect(both).toMatchObject({ solved: 3, best: { 3: 5, 4: 12 } })
    expect(both.profiles.ann).toEqual({ solved: 2, best: { 3: 9, 4: 12 } })
    expect(isValidStats(both)).toBe(true)
  })

  it('are refused when a save is damaged', () => {
    expect(isValidStats({ solved: -1, best: {}, profiles: {} })).toBe(false)
    expect(isValidStats({ solved: 1, best: { 3: 'nine' }, profiles: {} })).toBe(false)
    expect(isValidStats({ solved: 1, best: {} })).toBe(false)
  })

  it('unlock a board of every size', () => {
    const every = ACHIEVEMENT_CATALOG.find(({ id }) => id === 'every_size')
    const played = SIZES.slice(0, 2).reduce((stats, size) => applySolved(stats, { size, moves: 4 }, null), DEFAULT_STATS)
    expect(every?.isUnlocked(played)).toBe(false)
    expect(every?.isUnlocked(applySolved(played, { size: SIZES[2], moves: 4 }, null))).toBe(true)
  })
})
