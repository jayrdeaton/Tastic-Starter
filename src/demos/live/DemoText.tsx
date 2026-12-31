import { useAutoPaperTheme } from '@rific/auto-paper'
import { Text } from 'react-native-paper'

/** A line saying what an example shows, or what it's up to */
export function DemoText({ children }: { children: string }) {
  const { colors } = useAutoPaperTheme()
  return (
    <Text variant='bodySmall' style={{ color: colors.onSurfaceVariant }}>
      {children}
    </Text>
  )
}
