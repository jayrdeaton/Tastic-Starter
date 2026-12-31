import { readableTone, useAutoPaperTheme } from '@rific/auto-paper'
import { accentHeaderProps, DialogHeader, overlayActionStyles, OverlayBackdrop, OverlayCard, useDialogAccent, useOverlayCardColors } from '@rific/dialogs'
import { Button } from '@rific/feedback-press'
import { safeBack } from '@tastic/shell'
import { StyleSheet } from 'react-native'
import { Text } from 'react-native-paper'

interface Props {
  icon: string
  title: string
  /** The winner's as picked, for a game with two */
  color?: string
  lines: readonly string[]
  againLabel: string
  onAgain: () => void
}

/** How a round ended, over the board, with another one or the way out */
export function ResultCard({ icon, title, color, lines, againLabel, onAgain }: Props) {
  const { fg } = useOverlayCardColors()
  const { dark } = useAutoPaperTheme()
  const accent = useDialogAccent()
  // A color that reads as text is the title's too. One that doesn't is the icon's alone, with a darker line round it, as in every dialog.
  const line = color && readableTone(color, dark)
  const header = !color ? accentHeaderProps(accent) : line === color ? { color } : accentHeaderProps({ fill: color, onFill: color, text: fg, line })
  return (
    <OverlayBackdrop>
      <OverlayCard accessibilityViewIsModal style={styles.card}>
        <DialogHeader icon={icon} title={title} {...header} />
        {lines.map((line) => (
          <Text key={line} variant='bodyLarge' style={[styles.line, { color: fg }]}>
            {line}
          </Text>
        ))}
        <Button mode='outlined' textColor={fg} onPress={() => safeBack()} style={overlayActionStyles.actionButton}>
          Done
        </Button>
        <Button mode='contained' buttonColor={accent.fill} textColor={accent.onFill} onPress={onAgain} style={overlayActionStyles.actionButton}>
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
