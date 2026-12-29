import type { GameIconProps } from '@tastic/shell'
import Svg, { Circle, Rect } from 'react-native-svg'

/** Rally on Home: the two paddles, with the ball on its way */
export function RallyIcon({ size, p1Color, p2Color, dark }: GameIconProps) {
  return (
    <Svg width={size} height={size} viewBox='0 0 96 96'>
      <Rect x={10} y={10} width={44} height={13} rx={6.5} fill={p2Color} />
      <Circle cx={58} cy={46} r={10} fill={dark ? '#FFFFFF' : '#000000'} />
      <Rect x={42} y={73} width={44} height={13} rx={6.5} fill={p1Color} />
    </Svg>
  )
}
