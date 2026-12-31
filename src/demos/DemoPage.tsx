import { useAutoPaperTheme } from '@rific/auto-paper'
import { IconButton } from '@rific/feedback-press'
import { FadingScrollView } from '@rific/scroll-view/fading'
import { ScreenFrame } from '@tastic/hud/chrome'
import { safeBack } from '@tastic/shell'
import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { useScreenColor } from '@/shared/useScreenColor'

// Rific Starter's, whose pages these are laid out like
const MAX_WIDTH = 640

interface ActionProps {
  icon: string
  label: string
  onPress: () => void
}

interface PageProps {
  title: string
  /** A small line under the title */
  caption?: string
  /** Off for Home, which has nowhere to go back to */
  back?: boolean
  /** A button at the other end of the title */
  action?: ActionProps
  children: ReactNode
}

/** A page of the starter's own: its title centered, a way back, and what it shows, fading out at
 * the edges as it scrolls, as the games' Settings, Profiles and Stats do */
export function DemoPage({ title, caption, back = true, action, children }: PageProps) {
  const { colors } = useAutoPaperTheme()
  const screenColor = useScreenColor()
  const { top, bottom } = useSafeAreaInsets()
  return (
    <ScreenFrame>
      <View style={[styles.fill, { backgroundColor: screenColor }]}>
        <View style={[styles.header, { marginTop: top }]}>
          <View style={styles.side}>{back && <IconButton icon='arrow-left' size={24} iconColor={colors.onSurface} accessibilityLabel='Back' onPress={() => safeBack()} />}</View>
          <View style={styles.titles}>
            <Text variant='titleLarge' numberOfLines={1} accessibilityRole='header' style={{ color: colors.onSurface }}>
              {title}
            </Text>
            {caption && (
              <Text variant='bodySmall' numberOfLines={1} style={{ color: colors.onSurfaceVariant }}>
                {caption}
              </Text>
            )}
          </View>
          <View style={styles.side}>{action && <IconButton icon={action.icon} size={24} iconColor={colors.onSurface} accessibilityLabel={action.label} onPress={action.onPress} />}</View>
        </View>
        <FadingScrollView style={styles.fill} contentContainerStyle={[styles.content, { paddingBottom: bottom + 24 }]} showsVerticalScrollIndicator={false}>
          {children}
        </FadingScrollView>
      </View>
    </ScreenFrame>
  )
}

interface SectionProps {
  title: string
  /** What it is and where it's from */
  body?: string
  children: ReactNode
}

export function DemoSection({ title, body, children }: SectionProps) {
  const { colors } = useAutoPaperTheme()
  return (
    <View style={styles.section}>
      <Text variant='titleMedium' style={{ color: colors.onSurface }}>
        {title}
      </Text>
      {body && (
        <Text variant='bodySmall' style={{ color: colors.onSurfaceVariant }}>
          {body}
        </Text>
      )}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  content: { alignSelf: 'center', gap: 20, maxWidth: MAX_WIDTH, paddingHorizontal: 16, paddingTop: 16, width: '100%' },
  fill: { flex: 1 },
  header: { alignItems: 'center', alignSelf: 'center', flexDirection: 'row', height: 56, maxWidth: MAX_WIDTH, width: '100%' },
  section: { gap: 12 },
  // The same width at both ends, with a button or without, so the title sits in the middle
  side: { alignItems: 'center', width: 56 },
  titles: { alignItems: 'center', flex: 1 }
})
