import { useAutoPaperTheme } from '@rific/auto-paper'
import { Switch } from '@rific/feedback-press'
import { useEdgeGestureGuard } from '@tastic/edge-guard'
import { useState } from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { DemoText } from './DemoText'

const WHAT_TO_DO = {
  ios: 'Turn it on, then swipe up from the bottom of the screen. The first swipe only brings up the bar, and the second leaves the app.',
  android: "On Android the guard is a screen option, on this starter's play screens. Turn on Require Second Swipe in Settings and start a game to try it.",
  web: 'A browser has no edge swipes to guard, so there is nothing to try here. Open this page on a phone.'
}

/** The guard on this page alone. A game's is the setting in the shell's Settings. */
export function EdgeGuardDemo() {
  const { colors } = useAutoPaperTheme()
  const [guarded, setGuarded] = useState(false)
  useEdgeGestureGuard(guarded)
  if (Platform.OS !== 'ios') return <DemoText>{Platform.OS === 'android' ? WHAT_TO_DO.android : WHAT_TO_DO.web}</DemoText>
  return (
    <>
      <DemoText>{WHAT_TO_DO.ios}</DemoText>
      <View style={styles.row}>
        <Text variant='bodyLarge' style={{ color: colors.onSurface }}>
          Guard This Page
        </Text>
        <Switch value={guarded} onValueChange={setGuarded} accessibilityLabel='Guard This Page' />
      </View>
    </>
  )
}

const styles = StyleSheet.create({ row: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' } })
