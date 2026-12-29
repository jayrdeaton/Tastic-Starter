import { Canvas, Circle, DashPathEffect, Group, Line, RoundedRect, vec } from '@shopify/react-native-skia'
import type { Seat } from '@tastic/shell'
import { type SharedValue, useDerivedValue } from 'react-native-reanimated'

import { BALL_RADIUS, COURT, PADDLE, paddleY } from '../engine'

export interface CourtProps {
  /** Screen points to one of the court's own */
  scale: number
  ballX: SharedValue<number>
  ballY: SharedValue<number>
  paddles: Record<Seat, SharedValue<number>>
  colors: { floor: string; line: string; ball: string; seats: Record<Seat, string> }
}

/** The court, drawn by Skia from shared values, so nothing renders as the ball moves. Always reach it through CourtHost: on the web Skia
 *  has to load first. */
export default function Court({ scale, ballX, ballY, paddles, colors }: CourtProps) {
  return (
    <Canvas style={{ height: COURT.height * scale, width: COURT.width * scale }}>
      <Group transform={[{ scale }]}>
        <RoundedRect x={0} y={0} width={COURT.width} height={COURT.height} r={16} color={colors.floor} />
        <Line p1={vec(16, COURT.height / 2)} p2={vec(COURT.width - 16, COURT.height / 2)} color={colors.line} strokeWidth={2}>
          <DashPathEffect intervals={[8, 8]} />
        </Line>
        <Paddle seat={1} x={paddles[1]} color={colors.seats[1]} />
        <Paddle seat={2} x={paddles[2]} color={colors.seats[2]} />
        <Circle cx={ballX} cy={ballY} r={BALL_RADIUS} color={colors.ball} />
      </Group>
    </Canvas>
  )
}

function Paddle({ seat, x, color }: { seat: Seat; x: SharedValue<number>; color: string }) {
  const left = useDerivedValue(() => x.get() - PADDLE.width / 2)
  return <RoundedRect x={left} y={paddleY(seat) - PADDLE.height / 2} width={PADDLE.width} height={PADDLE.height} r={PADDLE.height / 2} color={color} />
}
