import { Canvas } from '@shopify/react-native-skia'
import { GravityWell } from '@tastic/sprites/gravity'
import { Portal, type PortalVariant, usePortalProgress } from '@tastic/sprites/portal'
import { CelebrationRings, Disc, MysteryPickup } from '@tastic/sprites/shapes'
import { useEffect } from 'react'
import { useSharedValue } from 'react-native-reanimated'

interface Stage {
  width: number
  height: number
  color: string
  ink: string
}

type Sprite = { sprite: 'portal'; variant: PortalVariant } | { sprite: 'well'; attracting: boolean } | { sprite: 'pickup' } | { sprite: 'rings'; triggerKey: number | null }

export type SkiaSpritesProps = Stage & Sprite

const RADIUS = 60

/** One sprite in the middle of a canvas. Always reach it through SkiaSpritesHost: on the web Skia has to load first. */
export default function SkiaSprites(props: SkiaSpritesProps) {
  const { width, height, color, ink } = props
  const center = { x: width / 2, y: height / 2 }
  return (
    <Canvas style={{ height, width }}>
      {props.sprite === 'portal' && <PortalSprite {...center} color={color} variant={props.variant} />}
      {props.sprite === 'well' && <WellSprite {...center} color={color} attracting={props.attracting} />}
      {props.sprite === 'pickup' && <MysteryPickup {...center} radius={24} color={color} />}
      {props.sprite === 'rings' && (
        <>
          <CelebrationRings {...center} color={color} baseRadius={16} maxExpansionRadius={RADIUS} triggerKey={props.triggerKey} />
          <Disc {...center} radius={14} color={ink} />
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

function WellSprite({ x, y, color, attracting }: MovingProps & { attracting: boolean }) {
  return <GravityWell x={useShared(x)} y={useShared(y)} holeRadius={useShared(18)} attracting={useShared(attracting)} foreground={useShared(color)} progress={usePortalProgress()} />
}
