import type { GameIconProps } from '@tastic/shell'
import Svg, { Rect } from 'react-native-svg'

const CELLS = [0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => ({ x, y })))

/** Lights on Home: a board with a light and its neighbors on */
export function LightsIcon({ size, p1Color, dark }: GameIconProps) {
  return (
    <Svg width={size} height={size} viewBox='0 0 96 96'>
      {CELLS.map(({ x, y }) => (
        <Rect key={`${x},${y}`} x={4 + x * 31} y={4 + y * 31} width={26} height={26} rx={7} fill={x === 1 || y === 1 ? p1Color : dark ? '#3A3A3A' : '#D5D5D5'} />
      ))}
    </Svg>
  )
}
