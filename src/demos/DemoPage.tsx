import { useAutoPaperTheme } from '@rific/auto-paper'
import { IconButton } from '@rific/feedback-press'
import { ScreenFrame } from '@tastic/hud/chrome'
import { safeBack } from '@tastic/shell'
import type { ReactNode } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { useScreenColor } from '@/shared/useScreenColor'

const MAX_WIDTH = 560

/** A demo's page: a back button, its title, and what it shows */
export function DemoPage({ title, children }: { title: string; children: ReactNode }) {
  const { colors } = useAutoPaperTheme()
  const screenColor = useScreenColor()
  const { top, bottom } = useSafeAreaInsets()
  return (
    <ScreenFrame>
      <ScrollView style={[styles.fill, { backgroundColor: screenColor }]} contentContainerStyle={[styles.content, { paddingBottom: bottom + 24, paddingTop: top + 8 }]}>
        <View style={styles.header}>
          <IconButton icon='arrow-left' accessibilityLabel='Back' onPress={() => safeBack()} />
          <Text variant='headlineSmall' accessibilityRole='header' style={[styles.fill, { color: colors.onSurface }]}>
            {title}
          </Text>
        </View>
        {children}
      </ScrollView>
    </ScreenFrame>
  )
}

interface SectionProps {
  title: string
  /** What it is and where it's from */
  body: string
  children: ReactNode
}

export function DemoSection({ title, body, children }: SectionProps) {
  const { colors } = useAutoPaperTheme()
  return (
    <View style={styles.section}>
      <Text variant='titleMedium' style={{ color: colors.onSurface }}>
        {title}
      </Text>
      <Text variant='bodyMedium' style={{ color: colors.onSurfaceVariant }}>
        {body}
      </Text>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  content: { alignSelf: 'center', gap: 28, maxWidth: MAX_WIDTH, paddingHorizontal: 16, width: '100%' },
  fill: { flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', gap: 4 },
  section: { gap: 8 }
})
