import { useAutoPaperTheme } from '@rific/auto-paper'
import { Button } from '@rific/feedback-press'
import { Linking, Platform, StyleSheet, View } from 'react-native'
import { Divider, Surface, Text } from 'react-native-paper'

import { DemoPage, DemoSection } from './DemoPage'
import { LIVE } from './live'
import type { PackageEntry } from './packages'

/** One package: what it is, a live example (or how to install it), what it can do, and the code to start from */
export function PackagePage({ entry }: { entry: PackageEntry }) {
  const { colors } = useAutoPaperTheme()
  const { name, title, about, features, install, usage, repo } = entry
  const Live = LIVE[name]
  return (
    <DemoPage title={title} caption={`@tastic/${name}`}>
      <Text variant='bodyMedium' style={{ color: colors.onSurfaceVariant }}>
        {about}
      </Text>
      <Divider />
      {Live && (
        <View style={styles.live}>
          <DemoSection title='Try It'>
            <Live />
          </DemoSection>
        </View>
      )}
      {install && (
        <DemoSection title='Install' body='Not installed in this starter. Its README lists anything else it needs.'>
          <Code>{install}</Code>
        </DemoSection>
      )}
      <Divider />
      <DemoSection title='Features'>
        {features.map((feature) => (
          <View key={feature} style={styles.feature}>
            <Text style={{ color: colors.primary }}>•</Text>
            <Text variant='bodyMedium' style={[styles.fill, { color: colors.onSurfaceVariant }]}>
              {feature}
            </Text>
          </View>
        ))}
      </DemoSection>
      <Divider />
      <DemoSection title='Usage'>
        <Code>{usage}</Code>
      </DemoSection>
      <View style={styles.start}>
        <Button mode='outlined' icon='open-in-new' accessibilityRole='link' onPress={() => Linking.openURL(`https://github.com/jayrdeaton/${repo}`)}>
          Full README
        </Button>
      </View>
    </DemoPage>
  )
}

function Code({ children }: { children: string }) {
  const { colors } = useAutoPaperTheme()
  return (
    <Surface elevation={0} style={[styles.codeBlock, { backgroundColor: colors.surfaceVariant }]}>
      <Text selectable style={[styles.code, { color: colors.onSurfaceVariant }]}>
        {children}
      </Text>
    </Surface>
  )
}

const styles = StyleSheet.create({
  code: { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', fontSize: 12, lineHeight: 20 },
  codeBlock: { borderRadius: 12, padding: 16 },
  feature: { flexDirection: 'row', gap: 10 },
  fill: { flex: 1 },
  // Over the sections below, for a menu open in the example
  live: { zIndex: 1 },
  start: { alignItems: 'flex-start' }
})
