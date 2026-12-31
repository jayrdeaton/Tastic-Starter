import { useAutoPaperTheme } from '@rific/auto-paper'
import { useDialogAccent } from '@rific/dialogs'
import { Button, Card } from '@rific/feedback-press'
import { SettingsDialog } from '@tastic/shell'
import { type Href, router } from 'expo-router'
import { useState } from 'react'
import { Linking, StyleSheet, View } from 'react-native'
import { Avatar, Divider, Text } from 'react-native-paper'

import { games, pack } from '@/pack'

import { DemoPage, DemoSection } from './DemoPage'
import { INSTALLED, OPTIONAL, type PackageEntry } from './packages'

const packageHref = ({ name }: PackageEntry): Href => ({ pathname: '/packages/[name]', params: { name } })

/** The starter's Home: every @tastic package, each opening its own page. A game puts the shell's HomeScreen here instead (README). */
export function PackageList() {
  const { colors } = useAutoPaperTheme()
  const [settingsOpen, setSettingsOpen] = useState(false)
  return (
    <>
      <DemoPage title={pack.name} back={false} action={{ icon: 'cog', label: 'Settings', onPress: () => setSettingsOpen(true) }}>
        <Text variant='bodyLarge' style={{ color: colors.onSurfaceVariant }}>
          A template for Expo games, with the @tastic packages wired together. Open one to see what it does, and to try it.
        </Text>
        <DemoSection title='Included Packages'>
          {INSTALLED.map((entry) => (
            <LinkCard key={entry.name} title={`@tastic/${entry.name}`} body={entry.summary} icon={entry.icon} action='View Demo' onPress={() => router.push(packageHref(entry))} />
          ))}
        </DemoSection>
        <Divider />
        <DemoSection title='Optional Packages' body='Not installed by default. Add the ones your game needs.'>
          {OPTIONAL.map((entry) => (
            <LinkCard key={entry.name} title={`@tastic/${entry.name}`} body={entry.summary} icon={entry.icon} action='Learn More' onPress={() => router.push(packageHref(entry))} />
          ))}
        </DemoSection>
        <Divider />
        <DemoSection title='Working Together' body='Two small games to copy from, made with the packages above.'>
          {games.map(({ id, title, blurb }) => (
            <LinkCard key={id} title={title} body={blurb} icon='gamepad-variant-outline' action='Play' onPress={() => router.push({ pathname: '/loadout/[game]', params: { game: id } })} />
          ))}
        </DemoSection>
        <Divider />
        <DemoSection title='Not Making a Game?' body='The @rific packages these are built on have a starter of their own.'>
          <View style={styles.start}>
            <Button mode='outlined' icon='open-in-new' accessibilityRole='link' onPress={() => Linking.openURL('https://github.com/jayrdeaton/Rific-Starter')}>
              Rific Starter
            </Button>
          </View>
        </DemoSection>
      </DemoPage>
      <SettingsDialog visible={settingsOpen} onDismiss={() => setSettingsOpen(false)} showProfile />
    </>
  )
}

interface LinkCardProps {
  title: string
  body: string
  icon: string
  action: string
  onPress: () => void
}

function LinkCard({ title, body, icon, action, onPress }: LinkCardProps) {
  // The icon's circle is filled, so it's the color as picked rather than the theme's shade for text (src/pack.ts)
  const { fill, onFill } = useDialogAccent()
  return (
    <Card mode='elevated' onPress={onPress} accessibilityLabel={`${title}. ${body}`}>
      <Card.Title style={styles.cardTitle} title={title} titleVariant='labelLarge' subtitle={body} subtitleNumberOfLines={3} left={(props) => <Avatar.Icon {...props} icon={icon} size={40} color={onFill} style={{ backgroundColor: fill }} />} />
      <Card.Actions>
        <Button compact accessibilityLabel={`${action}: ${title}`} onPress={onPress}>
          {action}
        </Button>
      </Card.Actions>
    </Card>
  )
}

const styles = StyleSheet.create({
  cardTitle: { paddingVertical: 11 },
  start: { alignItems: 'flex-start' }
})
