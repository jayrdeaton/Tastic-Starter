import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button, SegmentedButtons } from '@rific/feedback-press'
import { ActivityStatSection, InlineColorPicker, OptionActions, OptionGroup, ReadyButton, SectionedDropdown, StatRow, StatSection, usePopoverHost } from '@tastic/hud'
import { DirectionKeysHint, type GuideStep, HowToPlayDialog, SeatDiagram, SwipeHint } from '@tastic/hud/guide'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { usePickedColors } from '@/shared/pickedColors'

import { DemoSection } from '../DemoPage'

const SIZES = [
  { value: 'small', label: 'Small', icon: 'size-s' },
  { value: 'medium', label: 'Medium', icon: 'size-m' },
  { value: 'large', label: 'Large', icon: 'size-l' }
]
const EXTRAS = [
  { value: 'walls', label: 'Walls', icon: 'wall' },
  { value: 'portals', label: 'Portals', icon: 'circle-double' },
  { value: 'pickups', label: 'Pickups', icon: 'star-four-points' }
]
const START = { size: 'medium', extras: ['walls'] }

/** Controls for two players, a game's options, its stats and its How to Play cards. Nothing here is saved. */
export function HudDemo() {
  const picked = usePickedColors()
  return (
    <>
      <View style={styles.above}>
        <DemoSection title='Two Players' body='Open both color pickers. Each player has a host of their own, so neither closes the other.'>
          <View style={styles.players}>
            <Player name='Player 1' start={picked.primary} />
            <Player name='Player 2' start={picked.secondary} />
          </View>
        </DemoSection>
      </View>
      <Options />
      <DemoSection title='Stats' body='StatSection and StatRow for your own, and ActivityStatSection for the days played.'>
        <StatSection label='MATCHES'>
          <StatRow label='Played' value='12' />
          <StatRow label='Won' value='7' />
        </StatSection>
        <ActivityStatSection stats={{ distinctDaysPlayed: 9, currentDayStreak: 2, bestDayStreak: 5 }} />
      </DemoSection>
      <Guide />
    </>
  )
}

function Player({ name, start }: { name: string; start: string }) {
  const { colors, dark } = useAutoPaperTheme()
  const host = usePopoverHost()
  const [color, setColor] = useState(start)
  const [ready, setReady] = useState(false)
  return (
    <View style={styles.player}>
      <Text variant='labelLarge' style={{ color: colors.onSurface }}>
        {name}
      </Text>
      {/* Over the button below, for the open picker */}
      <View style={styles.above}>
        <InlineColorPicker id={`${name}-color`} host={host} value={color} onChange={setColor} dark={dark} columns={3} accessibilityLabel={`${name} color`} />
      </View>
      <ReadyButton color={color} ready={ready} onToggleReady={() => setReady(!ready)} />
    </View>
  )
}

/** One description of the options, drawn as dials or as a list */
function Options() {
  const { colors, dark } = useAutoPaperTheme()
  const host = usePopoverHost()
  const [form, setForm] = useState('dials')
  const [options, setOptions] = useState(START)
  const compact = form === 'dials'
  const menu = { host, dark, accentColor: colors.primary, onAccentColor: colors.onPrimary, mutedColor: colors.onSurfaceVariant }
  const randomize = () => setOptions({ size: SIZES[Math.floor(Math.random() * SIZES.length)].value, extras: EXTRAS.filter(() => Math.random() < 0.5).map(({ value }) => value) })
  return (
    // Over the sections below, for an open menu
    <View style={host.openId !== null && styles.above}>
      <DemoSection title='Setup Options' body='Dials where two share the screen, or a list for one. OptionGroup draws either from the same SectionedDropdowns.'>
        <SegmentedButtons
          value={form}
          onValueChange={(value) => setForm(String(value))}
          buttons={[
            { value: 'dials', label: 'Dials' },
            { value: 'list', label: 'List' }
          ]}
        />
        <View style={styles.actions}>
          <OptionActions compact={compact} color={colors.onSurface} onRandomize={randomize} onReset={() => setOptions(START)} />
        </View>
        <OptionGroup compact={compact}>
          <SectionedDropdown {...menu} id='demo-size' icon='resize' accessibilityLabel='Board Size' sections={[{ kind: 'single', id: 'size', options: SIZES, value: options.size, onChange: (size: string) => setOptions({ ...options, size }) }]} />
          <SectionedDropdown {...menu} id='demo-extras' icon='puzzle' accessibilityLabel='Extras' sections={[{ kind: 'multi', id: 'extras', options: EXTRAS, value: options.extras, onChange: (extras: string[]) => setOptions({ ...options, extras }), allClear: true }]} />
        </OptionGroup>
      </DemoSection>
    </View>
  )
}

function Guide() {
  const { colors } = useAutoPaperTheme()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const steps: GuideStep[] = [
    { title: 'Swipe to Turn', body: 'SwipeHint shows which way.', art: <SwipeHint direction='right' color={colors.primary} /> },
    { title: 'Or Use the Keys', body: 'DirectionKeysHint shows the keys a player really has.', art: <DirectionKeysHint color={colors.primary} labels={{ up: 'W', left: 'A', down: 'S', right: 'D' }} /> },
    { title: 'Sit Across', body: 'SeatDiagram shows who has which end.', art: <SeatDiagram topColor={colors.secondary} bottomColor={colors.primary} /> }
  ]
  return (
    <DemoSection title='How to Play' body='The cards a game shows the first time, with the pictures that come with them (@tastic/hud/guide).'>
      <Button mode='contained-tonal' icon='help-circle-outline' onPress={() => setOpen(true)}>
        Show the Cards
      </Button>
      <HowToPlayDialog visible={open} steps={steps} onFinish={close} onSkip={close} />
    </DemoSection>
  )
}

const styles = StyleSheet.create({
  above: { zIndex: 1 },
  actions: { alignItems: 'center' },
  player: { alignItems: 'center', gap: 12 },
  players: { flexDirection: 'row', justifyContent: 'space-around' }
})
