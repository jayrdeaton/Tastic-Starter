import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button } from '@rific/feedback-press'
import { ConfirmDialog, InlineColorPicker, usePopoverHost } from '@tastic/hud'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { DemoText } from './DemoText'

/** Two players' color pickers, open at once, and a dialog */
export function HudDemo() {
  const { colors } = useAutoPaperTheme()
  const [asking, setAsking] = useState(false)
  const [answer, setAnswer] = useState('')
  return (
    <>
      <DemoText>Open both color pickers. Each player has a host of their own, so neither closes the other.</DemoText>
      <View style={styles.players}>
        <Player name='Player 1' start={colors.primary} />
        <Player name='Player 2' start={colors.secondary} />
      </View>
      <Button mode='contained-tonal' icon='exit-run' onPress={() => setAsking(true)}>
        Quit the Match
      </Button>
      {answer !== '' && <DemoText>{answer}</DemoText>}
      <ConfirmDialog
        visible={asking}
        icon='exit-run'
        title='Quit Match?'
        message="This match won't count."
        confirmLabel='Quit'
        cancelLabel='Keep Playing'
        destructive
        onConfirm={() => {
          setAnswer('You quit.')
          setAsking(false)
        }}
        onCancel={() => {
          setAnswer('You kept playing.')
          setAsking(false)
        }}
      />
    </>
  )
}

function Player({ name, start }: { name: string; start: string }) {
  const { colors, dark } = useAutoPaperTheme()
  const host = usePopoverHost()
  const [color, setColor] = useState(start)
  return (
    <View style={styles.player}>
      <InlineColorPicker id={`${name}-color`} host={host} value={color} onChange={setColor} dark={dark} columns={3} />
      <Text variant='labelLarge' style={{ color: colors.onSurface }}>
        {name}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  player: { alignItems: 'center', gap: 4 },
  // Over the button below, for the open pickers
  players: { flexDirection: 'row', justifyContent: 'space-around', zIndex: 1 }
})
