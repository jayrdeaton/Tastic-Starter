import type { HeroTitleProps } from '@tastic/shell'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'

const MOST_SIZE = 60
// The most of the window's width the longer word takes, and about how wide a letter is for its size
const MOST_WIDTH = 0.8
const LETTER_WIDTH = 0.62

// Home's hero: the pack's name, a word in each seat's color. Replace it with the game's own art. A hero that moves pauses while `active`
// is false.
export function HeroTitle({ words, p1Color, p2Color, scale = 1 }: HeroTitleProps) {
  const { width } = useWindowDimensions()
  const longest = Math.max(...words.map((word) => word.length))
  const fontSize = Math.min(MOST_SIZE * scale, (width * MOST_WIDTH) / (longest * LETTER_WIDTH))
  return (
    <View accessible accessibilityRole='header' accessibilityLabel={words.join(' ')} style={styles.words}>
      {words.map((word, i) => (
        <Text key={word} allowFontScaling={false} style={[styles.word, { color: i === 0 ? p1Color : p2Color, fontSize, lineHeight: fontSize }]}>
          {word}
        </Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  word: { fontWeight: '900', letterSpacing: -1 },
  words: { alignItems: 'center' }
})
