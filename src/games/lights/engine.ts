import { ALL_DIRECTIONS, type GridCell, type GridSize, isInBounds, stepCell } from '@tastic/grid'

// Lights: a board of lights, some of them on. Press one and it flips, with the ones beside, above and below it. Turn them all off.
// No React here, so the rules can be tested on their own.

export const SIZES = [3, 4, 5] as const
export type Size = (typeof SIZES)[number]

export type Scramble = 'light' | 'heavy'

// How many different lights are pressed to make a puzzle, as a share of the board
const SCRAMBLE_SHARE: Record<Scramble, number> = { light: 0.25, heavy: 0.5 }

export interface LightsState {
  size: Size
  /** Which lights are on, row by row */
  lit: readonly boolean[]
  moves: number
}

const gridOf = (size: Size): GridSize => ({ cols: size, rows: size })
const indexOf = ({ x, y }: GridCell, size: Size): number => y * size + x
const cellOf = (index: number, size: Size): GridCell => ({ x: index % size, y: Math.floor(index / size) })

/** The light pressed and its neighbors on the board */
export function flippedBy(index: number, size: Size): number[] {
  const cell = cellOf(index, size)
  return [cell, ...ALL_DIRECTIONS.map((direction) => stepCell(cell, direction))].filter((each) => isInBounds(each, gridOf(size))).map((each) => indexOf(each, size))
}

const flip = (lit: readonly boolean[], index: number, size: Size): boolean[] => {
  const flipped = flippedBy(index, size)
  return lit.map((on, i) => (flipped.includes(i) ? !on : on))
}

export const isSolved = ({ lit }: LightsState): boolean => lit.every((on) => !on)

export function press(state: LightsState, index: number): LightsState {
  if (isSolved(state)) return state
  return { ...state, lit: flip(state.lit, index, state.size), moves: state.moves + 1 }
}

/** A new puzzle: a dark board with some lights pressed, so pressing the same ones again always solves it */
export function deal(size: Size, scramble: Scramble, random: () => number = Math.random): LightsState {
  const cells = Array.from({ length: size * size }, (_, i) => i)
  const count = Math.max(2, Math.round(cells.length * SCRAMBLE_SHARE[scramble]))
  let lit: boolean[] = cells.map(() => false)
  for (let i = 0; i < count; i++) {
    const [picked] = cells.splice(Math.floor(random() * cells.length), 1)
    lit = flip(lit, picked, size)
  }
  // On some boards two sets of presses can cancel out, and a puzzle has to have something to solve
  return lit.some(Boolean) ? { size, lit, moves: 0 } : { size, lit: flip(lit, 0, size), moves: 0 }
}
