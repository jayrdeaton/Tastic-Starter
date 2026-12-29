import { OptionActions, OptionGroup } from '@tastic/hud/lobby'
import type { LoadoutOptionsProps } from '@tastic/shell'
import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'

interface Props extends Pick<LoadoutOptionsProps, 'compact' | 'dark' | 'host' | 'onRandomize' | 'onReset'> {
  /** Every menu in the row, by id */
  ids: readonly string[]
  children: ReactNode
}

/** A game's options on its setup screen: Randomize and Reset over its menus (hud's SectionedDropdown), which draw as a list for one person
 *  and as dials where two share the screen */
export function LoadoutOptions({ ids, compact, dark, host, onRandomize, onReset, children }: Props) {
  const open = host.openId !== null && ids.includes(host.openId)
  return (
    <View style={[styles.container, open && styles.open]}>
      {onRandomize && onReset && <OptionActions compact={compact} onRandomize={onRandomize} onReset={onReset} color={dark ? '#FFFFFF' : '#000000'} />}
      <OptionGroup compact={compact}>{children}</OptionGroup>
    </View>
  )
}

export const pickRandom = <T,>(options: readonly { value: T }[]): T => options[Math.floor(Math.random() * options.length)].value

const styles = StyleSheet.create({
  container: { alignItems: 'stretch', gap: 4 },
  // An open menu has to paint above the panels after it, and on the web each view stacks on its own
  open: { zIndex: 100 }
})
