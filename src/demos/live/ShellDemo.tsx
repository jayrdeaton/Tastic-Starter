import { Button } from '@rific/feedback-press'
import { SettingsDialog, usePack } from '@tastic/shell'
import { router } from 'expo-router'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'

import { DemoText } from './DemoText'

/** The shell's own screens, which every game gets */
export function ShellDemo() {
  const { games } = usePack()
  const [settingsOpen, setSettingsOpen] = useState(false)
  return (
    <>
      <DemoText>These screens are all the shell&apos;s, filled in from this starter&apos;s pack.ts.</DemoText>
      <View style={styles.row}>
        <Button mode='contained-tonal' icon='tune' onPress={() => router.push({ pathname: '/loadout/[game]', params: { game: games[0].id } })}>
          Setup
        </Button>
        <Button mode='contained-tonal' icon='account-group' onPress={() => router.push('/profiles')}>
          Profiles
        </Button>
        <Button mode='contained-tonal' icon='chart-bar' onPress={() => router.push('/stats')}>
          Stats
        </Button>
        <Button mode='contained-tonal' icon='cog' onPress={() => setSettingsOpen(true)}>
          Settings
        </Button>
      </View>
      <SettingsDialog visible={settingsOpen} onDismiss={() => setSettingsOpen(false)} />
    </>
  )
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 } })
