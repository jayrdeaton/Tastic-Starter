import { Canvas } from '@shopify/react-native-skia'
import { GravityWell } from '@tastic/sprites/gravity'
import { Portal, type PortalVariant, usePortalProgress } from '@tastic/sprites/portal'
import { CelebrationRings, Disc, GoalPost, MysteryPickup, ObstacleRect } from '@tastic/sprites/shapes'
import { useEffect } from 'react'
import { useSharedValue } from 'react-native-reanimated'

interface Stage {
  width: number
  height: number
  color: string
  ink: string
}

type Sprite = { sprite: 'portal'; variant: PortalVariant } | { sprite: 'well'; attracting: boolean; periodMs: number } | { sprite: 'pickup' } | { sprite: 'rings'; triggerKey: number | null } | { sprite: 'goal' }

export type SkiaSpritesProps = Stage & Sprite

const RADIUS = 60
const GOAL_WIDTH = 96
const BLOCK = { width: 72, height: 20 }

/** One sprite in the middle of a canvas. Always reach it through SkiaSpritesHost: on the web Skia has to load first. */
export default function SkiaSprites(props: SkiaSpritesProps) {
  const { width, height, color, ink } = props
  const center = { x: width / 2, y: height / 2 }
  return (
    <Canvas style={{ height, width }}>
      {props.sprite === 'portal' && <PortalSprite {...center} color={color} variant={props.variant} />}
      {props.sprite === 'well' && <WellSprite {...center} color={color} attracting={props.attracting} periodMs={props.periodMs} />}
      {props.sprite === 'pickup' && <MysteryPickup {...center} radius={24} color={color} />}
      {props.sprite === 'rings' && (
        <>
          {/* The rings don't hide themselves before the first trigger, so they're only drawn from then on */}
          {props.triggerKey !== null && <CelebrationRings {...center} color={color} baseRadius={16} maxExpansionRadius={RADIUS} triggerKey={props.triggerKey} />}
          <Disc {...center} radius={14} color={ink} />
        </>
      )}
      {props.sprite === 'goal' && (
        <>
          <GoalPost x={center.x - GOAL_WIDTH / 2} y={40} radius={8} color={color} />
          <GoalPost x={center.x + GOAL_WIDTH / 2} y={40} radius={8} color={color} />
          <ObstacleRect x={center.x - BLOCK.width / 2} y={center.y - BLOCK.height / 2} {...BLOCK} color={color} opacity={0.3} strokeColor={color} strokeWidth={2} />
          <Disc x={center.x} y={height - 40} radius={14} color={ink} />
        </>
      )}
    </Canvas>
  )
}

interface MovingProps {
  x: number
  y: number
  color: string
}

// These two take shared values, so a game can move them every frame without a render. Here they only follow the props.
function useShared<T>(value: T) {
  const shared = useSharedValue(value)
  useEffect(() => {
    shared.set(value)
  }, [shared, value])
  return shared
}

function PortalSprite({ x, y, color, variant }: MovingProps & { variant: PortalVariant }) {
  return <Portal variant={variant} x={useShared(x)} y={useShared(y)} radius={useShared(RADIUS)} color={useShared(color)} progress={usePortalProgress()} />
}

function WellSprite({ x, y, color, attracting, periodMs }: MovingProps & { attracting: boolean; periodMs: number }) {
  // holeFillOpacity: the hole is filled in the dots' own color unless told otherwise, and at full strength that hides them
  return <GravityWell x={useShared(x)} y={useShared(y)} holeRadius={useShared(RADIUS)} attracting={useShared(attracting)} foreground={useShared(color)} holeFillOpacity={0.16} progress={usePortalProgress(periodMs)} />
}
