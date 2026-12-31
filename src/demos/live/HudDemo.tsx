import { useAutoPaperTheme } from '@rific/auto-paper'
import { InlineColorPicker, ReadyButton, usePopoverHost } from '@tastic/hud'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { DemoText } from './DemoText'

/** Two players' color pickers, open at once, and their ready buttons */
export function HudDemo() {
  const { colors } = useAutoPaperTheme()
  return (
    <>
      <DemoText>Open both color pickers. Each player has a host of their own, so neither closes the other.</DemoText>
      <View style={styles.players}>
        <Player name='Player 1' start={colors.primary} />
        <Player name='Player 2' start={colors.secondary} />
      </View>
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
      <View style={styles.picker}>
        <InlineColorPicker id={`${name}-color`} host={host} value={color} onChange={setColor} dark={dark} columns={3} />
      </View>
      <ReadyButton color={color} ready={ready} onToggleReady={() => setReady(!ready)} />
    </View>
  )
}

const styles = StyleSheet.create({
  picker: { zIndex: 1 },
  player: { alignItems: 'center', gap: 12 },
  players: { flexDirection: 'row', justifyContent: 'space-around' }
})
