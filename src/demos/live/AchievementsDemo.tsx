import { useDialogAccent } from '@rific/dialogs'
import { Button } from '@rific/feedback-press'
import { ACHIEVEMENT_TIER_COLORS, applyResult, applyWinStreak, DEFAULT_OUTCOME_RECORD, DEFAULT_WIN_STREAK, evaluateUnlockedIds, getWinRate, type OutcomeRecord, type RoundResult, tieredFamily } from '@tastic/achievements'
import { AchievementRow, LOCKED_BADGE_COLOR } from '@tastic/hud'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'

import { DemoText } from './DemoText'

const CATALOG = tieredFamily<OutcomeRecord>({
  id: 'wins',
  titles: { bronze: 'Winner', silver: 'Big Winner', gold: 'Champion' },
  description: (n) => `Win ${n} ${n === 1 ? 'game' : 'games'}.`,
  icon: 'trophy',
  thresholds: { bronze: 1, silver: 3, gold: 5 },
  value: (stats) => stats.wins
})

/** A family of three achievements, worked out from a win and loss record. Nothing here is saved. */
export function AchievementsDemo() {
  const [record, setRecord] = useState(DEFAULT_OUTCOME_RECORD)
  const [streak, setStreak] = useState(DEFAULT_WIN_STREAK)
  const { fill, onFill } = useDialogAccent()
  const unlocked = evaluateUnlockedIds(CATALOG, record)
  const play = (result: RoundResult) => {
    setRecord((before) => applyResult(before, result))
    setStreak((before) => applyWinStreak(before, result))
  }
  return (
    <>
      <DemoText>Win a few. Nothing here is saved.</DemoText>
      <View style={styles.row}>
        <Button mode='contained' buttonColor={fill} textColor={onFill} onPress={() => play('win')}>
          Win
        </Button>
        <Button mode='contained-tonal' onPress={() => play('loss')}>
          Lose
        </Button>
        <Button mode='contained-tonal' onPress={() => play('draw')}>
          Draw
        </Button>
      </View>
      <DemoText>{`${record.played} played, ${Math.round(getWinRate(record) * 100)}% won. Best streak: ${streak.bestWinStreak}.`}</DemoText>
      <View style={styles.list}>
        {CATALOG.map(({ id, icon, title, description, tier, progress }) => {
          const done = unlocked.has(id)
          return <AchievementRow key={id} icon={icon} title={title} description={description} badgeColor={done ? ACHIEVEMENT_TIER_COLORS[tier] : LOCKED_BADGE_COLOR} checkColor={ACHIEVEMENT_TIER_COLORS[tier]} unlockedLabel={done ? 'Unlocked' : undefined} progress={progress?.(record)} />
        })}
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  list: { gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }
})
