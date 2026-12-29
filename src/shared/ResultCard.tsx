import { Button } from '@rific/feedback-press'
import { DialogHeader, overlayActionStyles, OverlayBackdrop, OverlayCard, useOverlayCardColors } from '@tastic/hud/chrome'
import { safeBack } from '@tastic/shell'
import { StyleSheet } from 'react-native'
import { Text } from 'react-native-paper'

interface Props {
  icon: string
  title: string
  /** The winner's, for a game with two */
  color?: string
  lines: readonly string[]
  againLabel: string
  onAgain: () => void
}

/** How a round ended, over the board, with another one or the way out */
export function ResultCard({ icon, title, color, lines, againLabel, onAgain }: Props) {
  const { fg } = useOverlayCardColors()
  return (
    <OverlayBackdrop>
      <OverlayCard accessibilityViewIsModal style={styles.card}>
        <DialogHeader icon={icon} title={title} color={color} />
        {lines.map((line) => (
          <Text key={line} variant='bodyLarge' style={[styles.line, { color: fg }]}>
            {line}
          </Text>
        ))}
        <Button mode='outlined' textColor={fg} onPress={() => safeBack()} style={overlayActionStyles.actionButton}>
          Done
        </Button>
        <Button mode='contained' onPress={onAgain} style={overlayActionStyles.actionButton}>
          {againLabel}
        </Button>
      </OverlayCard>
    </OverlayBackdrop>
  )
}

const styles = StyleSheet.create({
  card: { alignItems: 'stretch', width: 300 },
  line: { textAlign: 'center' }
})
