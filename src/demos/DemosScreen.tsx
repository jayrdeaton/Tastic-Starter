import { useAutoPaperTheme } from '@rific/auto-paper'
import { Pressable } from '@rific/feedback-press'
import { type Href, router } from 'expo-router'
import { Linking, StyleSheet, View } from 'react-native'
import { Icon, Text } from 'react-native-paper'

import { DemoPage, DemoSection } from './DemoPage'

const DEMOS: readonly { title: string; body: string; icon: string; href: Href }[] = [
  { title: 'Grid', body: '@tastic/grid: cells, neighbors and how far one is from another', icon: 'grid', href: '/demos/grid' },
  { title: 'Sprites', body: '@tastic/sprites: fireworks, portals, wells, pickups and rings', icon: 'creation', href: '/demos/sprites' }
]

// Bigger pieces a few games use. They aren't dependencies here, so a new game installs only the ones it needs.
const MORE: readonly { name: string; body: string; icon: string; repo: string }[] = [
  { name: '@tastic/map', body: 'True-size maps on MapLibre, moved by the game', icon: 'map-outline', repo: 'React-Native-Game-Map' },
  { name: '@tastic/cards', body: 'Playing cards: faces, backs, court figures and suits', icon: 'cards-outline', repo: 'React-Native-Cards' },
  { name: '@tastic/wood', body: 'Stained wood, wooden dialogs and buttons, and glass marbles', icon: 'tree-outline', repo: 'React-Native-Wood' },
  { name: '@tastic/shooter', body: 'An engine for wave shooters: shots, foes, lives and waves', icon: 'crosshairs', repo: 'React-Native-Game-Shooter' }
]

/** The packages the two games don't show on their own */
export function DemosScreen() {
  return (
    <DemoPage title='Package Demos'>
      <DemoSection title='In This Starter' body='Lights and Rally use most of the packages. These two show the rest.'>
        {DEMOS.map(({ title, body, icon, href }) => (
          <Row key={title} title={title} body={body} icon={icon} role='button' onPress={() => router.push(href)} />
        ))}
      </DemoSection>
      <DemoSection title='To Add When You Need Them' body='Each one opens on GitHub.'>
        {MORE.map(({ name, body, icon, repo }) => (
          <Row key={name} title={name} body={body} icon={icon} role='link' onPress={() => Linking.openURL(`https://github.com/jayrdeaton/${repo}`)} />
        ))}
      </DemoSection>
    </DemoPage>
  )
}

interface RowProps {
  title: string
  body: string
  icon: string
  role: 'button' | 'link'
  onPress: () => void
}

function Row({ title, body, icon, role, onPress }: RowProps) {
  const { colors } = useAutoPaperTheme()
  return (
    <Pressable onPress={onPress} accessibilityRole={role} accessibilityLabel={`${title}. ${body}`} style={[styles.row, { backgroundColor: colors.surfaceVariant }]}>
      <Icon source={icon} size={24} color={colors.primary} />
      <View style={styles.words}>
        <Text variant='titleSmall' style={{ color: colors.onSurface }}>
          {title}
        </Text>
        <Text variant='bodySmall' style={{ color: colors.onSurfaceVariant }}>
          {body}
        </Text>
      </View>
      <Icon source={role === 'link' ? 'open-in-new' : 'chevron-right'} size={20} color={colors.onSurfaceVariant} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', borderCurve: 'continuous', borderRadius: 14, flexDirection: 'row', gap: 14, padding: 14 },
  words: { flex: 1 }
})
