import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button, Pressable, SegmentedButtons } from '@rific/feedback-press'
import { Fireworks } from '@tastic/sprites/fireworks'
import { useIsFocused } from 'expo-router'
import { useState } from 'react'
import { type LayoutChangeEvent, StyleSheet, View } from 'react-native'

import { usePickedColors } from '@/shared/pickedColors'

import { DemoSection } from '../DemoPage'
import { SkiaSpritesHost } from './SkiaSpritesHost'

const HEIGHT = 180
// Past the pickup's own edge, even at the top of its pulse
const PICKUP_TARGET = 72

type Variant = 'vortex' | 'rift' | 'warp'
type Strength = 'weak' | 'medium' | 'strong'

// How long a dot takes to cross the well: the stronger the pull, the faster it goes
const WELL_PERIOD_MS: Record<Strength, number> = { weak: 8000, medium: 4000, strong: 1600 }

/** @tastic/sprites, one of each. Fireworks draws with SVG; the rest are Skia, so they load through a host (SkiaSpritesHost). */
export function SpritesDemo() {
  const { colors, dark } = useAutoPaperTheme()
  const picked = usePickedColors()
  const focused = useIsFocused()
  const [width, setWidth] = useState(0)
  const [variant, setVariant] = useState<Variant>('vortex')
  const [attracting, setAttracting] = useState(true)
  const [strength, setStrength] = useState<Strength>('medium')
  const [collected, setCollected] = useState(false)
  const [rings, setRings] = useState(0)
  const onLayout = ({ nativeEvent }: LayoutChangeEvent) => setWidth(nativeEvent.layout.width)
  const look = { width, height: HEIGHT, color: picked.primary, ink: colors.onSurface }
  const frame = [styles.stage, { backgroundColor: colors.surfaceVariant }]

  return (
    <>
      <View onLayout={onLayout} />
      <DemoSection title='Fireworks' body='For a win. onBurst is there to add a sound or a buzz (@tastic/sprites/fireworks).'>
        <View style={frame}>{focused && <Fireworks colors={[picked.primary, picked.secondary, picked.tertiary]} dark={dark} />}</View>
      </DemoSection>
      <DemoSection title='Portals' body='Three looks on one clock, usePortalProgress (@tastic/sprites/portal).'>
        <SegmentedButtons
          value={variant}
          onValueChange={(value) => setVariant(value as Variant)}
          buttons={[
            { value: 'vortex', label: 'Vortex' },
            { value: 'rift', label: 'Rift' },
            { value: 'warp', label: 'Warp' }
          ]}
        />
        <View style={frame}>{width > 0 && <SkiaSpritesHost {...look} sprite='portal' variant={variant} />}</View>
      </DemoSection>
      <DemoSection title='Gravity Well' body='Pulls in or pushes out, faster when stronger (@tastic/sprites/gravity). @tastic/physics has the pull itself.'>
        <SegmentedButtons
          value={attracting ? 'in' : 'out'}
          onValueChange={(value) => setAttracting(value === 'in')}
          buttons={[
            { value: 'in', label: 'Pull' },
            { value: 'out', label: 'Push' }
          ]}
        />
        <SegmentedButtons
          value={strength}
          onValueChange={(value) => setStrength(value as Strength)}
          buttons={[
            { value: 'weak', label: 'Weak' },
            { value: 'medium', label: 'Medium' },
            { value: 'strong', label: 'Strong' }
          ]}
        />
        <View style={frame}>{width > 0 && <SkiaSpritesHost {...look} sprite='well' attracting={attracting} periodMs={WELL_PERIOD_MS[strength]} />}</View>
      </DemoSection>
      <DemoSection title='Pickup' body='Press it to collect it. Each new one grows in, then pulses (@tastic/sprites/shapes).'>
        <View style={frame}>
          {width > 0 && !collected && (
            <>
              <SkiaSpritesHost {...look} sprite='pickup' />
              <Pressable accessibilityRole='button' accessibilityLabel='Collect' onPress={() => setCollected(true)} style={[styles.pickup, { left: (width - PICKUP_TARGET) / 2 }]} />
            </>
          )}
        </View>
        <Button mode='contained-tonal' icon='replay' disabled={!collected} onPress={() => setCollected(false)}>
          Bring It Back
        </Button>
      </DemoSection>
      <DemoSection title='Celebration Rings' body='Around whoever scored. A new triggerKey sends them out (@tastic/sprites/shapes).'>
        <View style={frame}>{width > 0 && <SkiaSpritesHost {...look} sprite='rings' triggerKey={rings === 0 ? null : rings} />}</View>
        <Button mode='contained-tonal' icon='bullseye' onPress={() => setRings((n) => n + 1)}>
          Celebrate
        </Button>
      </DemoSection>
      <DemoSection title='A Goal' body='Two GoalPosts, an ObstacleRect in the way and a Disc to play with (@tastic/sprites/shapes).'>
        <View style={frame}>{width > 0 && <SkiaSpritesHost {...look} sprite='goal' />}</View>
      </DemoSection>
    </>
  )
}

const styles = StyleSheet.create({
  pickup: { borderRadius: PICKUP_TARGET / 2, height: PICKUP_TARGET, position: 'absolute', top: (HEIGHT - PICKUP_TARGET) / 2, width: PICKUP_TARGET },
  stage: { borderRadius: 16, height: HEIGHT, overflow: 'hidden' }
})
