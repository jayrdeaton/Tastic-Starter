import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button, SegmentedButtons } from '@rific/feedback-press'
import { Fireworks } from '@tastic/sprites/fireworks'
import { useIsFocused } from 'expo-router'
import { useState } from 'react'
import { type LayoutChangeEvent, StyleSheet, View } from 'react-native'

import { DemoPage, DemoSection } from './DemoPage'
import { SkiaSpritesHost } from './SkiaSpritesHost'

const HEIGHT = 180

type Variant = 'vortex' | 'rift' | 'warp'

/** @tastic/sprites, one of each. Fireworks draws with SVG; the rest are Skia, so they load through a host (SkiaSpritesHost). */
export function SpritesDemo() {
  const { colors, dark } = useAutoPaperTheme()
  const focused = useIsFocused()
  const [width, setWidth] = useState(0)
  const [variant, setVariant] = useState<Variant>('vortex')
  const [attracting, setAttracting] = useState(true)
  const [pickup, setPickup] = useState(0)
  const [rings, setRings] = useState(0)
  const onLayout = ({ nativeEvent }: LayoutChangeEvent) => setWidth(nativeEvent.layout.width)
  const look = { width, height: HEIGHT, color: colors.primary, ink: colors.onSurface }
  const frame = [styles.stage, { backgroundColor: colors.surfaceVariant }]

  return (
    <DemoPage title='Sprites'>
      <View onLayout={onLayout} />
      <DemoSection title='Fireworks' body='For a win. onBurst is there to add a sound or a buzz (@tastic/sprites/fireworks).'>
        <View style={frame}>{focused && <Fireworks colors={[colors.primary, colors.secondary, colors.tertiary]} dark={dark} />}</View>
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
      <DemoSection title='Gravity Well' body='Pulls in or pushes out (@tastic/sprites/gravity). @tastic/physics has the pull itself.'>
        <SegmentedButtons
          value={attracting ? 'in' : 'out'}
          onValueChange={(value) => setAttracting(value === 'in')}
          buttons={[
            { value: 'in', label: 'Pull' },
            { value: 'out', label: 'Push' }
          ]}
        />
        <View style={frame}>{width > 0 && <SkiaSpritesHost {...look} sprite='well' attracting={attracting} />}</View>
      </DemoSection>
      <DemoSection title='Pickup' body='Grows in, then pulses. A new key plays it again (@tastic/sprites/shapes).'>
        <View style={frame}>{width > 0 && <SkiaSpritesHost key={pickup} {...look} sprite='pickup' />}</View>
        <Button mode='contained-tonal' icon='replay' onPress={() => setPickup((n) => n + 1)}>
          Bring It Back
        </Button>
      </DemoSection>
      <DemoSection title='Celebration Rings' body='Around whoever scored. A new triggerKey sends them out (@tastic/sprites/shapes).'>
        <View style={frame}>{width > 0 && <SkiaSpritesHost {...look} sprite='rings' triggerKey={rings === 0 ? null : rings} />}</View>
        <Button mode='contained-tonal' icon='bullseye' onPress={() => setRings((n) => n + 1)}>
          Celebrate
        </Button>
      </DemoSection>
    </DemoPage>
  )
}

const styles = StyleSheet.create({ stage: { borderRadius: 16, height: HEIGHT, overflow: 'hidden' } })
