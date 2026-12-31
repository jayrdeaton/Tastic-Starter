import { useAutoPaperTheme } from '@rific/auto-paper'
import { usePopoverHost } from '@tastic/hud'
import { type Profile, ProfileChip, ProfilePicker } from '@tastic/profile'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { DemoText } from './DemoText'

const person = (id: string, name: string, color: string, tag: string, favorite = false): Profile => ({ id, name, color, tag, favorite, createdAt: 0, updatedAt: 0 })
// Made up, and kept out of the saved ones
const PEOPLE: readonly Profile[] = [person('amy', 'Amy', '#e91e63', 'AMY', true), person('ben', 'Ben', '#4caf50', 'B'), person('cleo', 'Cleo', '#ff9800', '🦊'), person('dev', 'Dev', '#3f51b5', '')]

/** Chips, and a seat's picker with four made-up players */
export function ProfileDemo() {
  const { colors, dark } = useAutoPaperTheme()
  const host = usePopoverHost()
  const [selected, setSelected] = useState<Profile | null>(PEOPLE[0])
  return (
    <>
      <DemoText>A tag is up to three letters or an emoji. Without one, the chip shows a person.</DemoText>
      <View style={styles.row}>
        {PEOPLE.map((profile) => (
          <View key={profile.id} style={styles.person}>
            <ProfileChip profile={profile} size={48} />
            <Text variant='labelMedium' style={{ color: colors.onSurface }}>
              {profile.name}
            </Text>
          </View>
        ))}
      </View>
      <DemoText>And one seat&apos;s picker. Amy is a favorite, so that profile comes first.</DemoText>
      <View style={styles.picker}>
        <ProfilePicker idPrefix='demo' host={host} profiles={[...PEOPLE]} selectedId={selected?.id ?? null} color={selected?.color ?? colors.primary} dark={dark} guestLabel='Guest' onSelect={setSelected} />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  person: { alignItems: 'center', gap: 4 },
  picker: { alignItems: 'center', zIndex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-around' }
})
