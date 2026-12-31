import { useAutoPaperTheme } from '@rific/auto-paper'
import { usePopoverHost } from '@tastic/hud'
import { OptionPicker, type Profile, ProfileChip, ProfilePicker, SegmentedPicker } from '@tastic/profile'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { usePickedColors } from '@/shared/pickedColors'

import { DemoText } from './DemoText'

const person = (id: string, name: string, color: string, tag: string, favorite = false): Profile => ({ id, name, color, tag, favorite, createdAt: 0, updatedAt: 0 })
// Made up, and kept out of the saved ones
const PEOPLE: readonly Profile[] = [person('amy', 'Amy', '#e91e63', 'AMY', true), person('ben', 'Ben', '#4caf50', 'B'), person('cleo', 'Cleo', '#ff9800', '🦊'), person('dev', 'Dev', '#3f51b5', '')]

const LEVELS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' }
]
const COUNTS = ['1', '2', '3', '4'].map((value) => ({ value, label: value }))

/** Chips, a seat's picker with four made-up players, and the two pickers for a seat with nobody saved in it */
export function ProfileDemo() {
  const { colors, dark } = useAutoPaperTheme()
  const picked = usePickedColors()
  const host = usePopoverHost()
  const [selected, setSelected] = useState<Profile | null>(PEOPLE[0])
  const [level, setLevel] = useState('medium')
  const [people, setPeople] = useState('1')
  const [cpus, setCpus] = useState('1')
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
        <ProfilePicker idPrefix='demo' host={host} profiles={[...PEOPLE]} selectedId={selected?.id ?? null} color={selected?.color ?? picked.primary} dark={dark} guestLabel='Guest' onSelect={setSelected} />
      </View>
      <DemoText>The same button for a CPU and its level (OptionPicker), and for a few small choices at once (SegmentedPicker).</DemoText>
      <View style={styles.pickers}>
        <OptionPicker id='demo-cpu' host={host} options={LEVELS} value={level} onChange={setLevel} color={picked.secondary} dark={dark} icon='robot-outline' caption='CPU' />
        <SegmentedPicker
          id='demo-players'
          host={host}
          segments={[
            { heading: 'People', options: COUNTS, value: people, onChange: setPeople },
            { heading: 'CPUs', options: COUNTS, value: cpus, onChange: setCpus }
          ]}
          label={`${people} + ${cpus}`}
          caption='Players'
          color={picked.tertiary}
          dark={dark}
          icon='account-group'
        />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  person: { alignItems: 'center', gap: 4 },
  picker: { alignItems: 'center', zIndex: 2 },
  pickers: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center', zIndex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-around' }
})
