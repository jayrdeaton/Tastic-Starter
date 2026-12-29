import { type AchievementDefinition, getAchievementCatalogRows, tieredFamily } from '@tastic/achievements'
import { AchievementCatalogSection, StatRow, StatSection } from '@tastic/hud/chrome'
import { createGameStats } from '@tastic/shell'

import { addFor, getBucket, isCount, isRecord, isValidFor, type WithProfiles } from '@/shared/stats'

import { type Size, SIZES } from './engine'

export interface Bucket {
  solved: number
  /** The fewest presses a board of each size was solved in, by size */
  best: Record<string, number>
}

export type StatsState = WithProfiles<Bucket>

const EMPTY: Bucket = { solved: 0, best: {} }
export const DEFAULT_STATS: StatsState = { ...EMPTY, profiles: {} }

const isValidBucket = (value: unknown): boolean => isRecord(value) && isCount(value.solved) && isRecord(value.best) && Object.values(value.best).every(isCount)
export const isValidStats = (value: unknown): value is StatsState => isValidFor(value, isValidBucket)

const getProfileStatsView = (bucket: Bucket): StatsState => ({ ...bucket, profiles: {} })

export const applySolved = (stats: StatsState, { size, moves }: { size: Size; moves: number }, profileId: string | null): StatsState => addFor(stats, [profileId], EMPTY, ({ solved, best }) => ({ solved: solved + 1, best: { ...best, [size]: Math.min(moves, best[size] ?? moves) } }))

// Never rename an id once the game ships: unlocks are saved under them
export const ACHIEVEMENT_CATALOG: AchievementDefinition<StatsState>[] = [...tieredFamily<StatsState>({ id: 'solved', titles: { bronze: 'Lights Out', silver: 'Night Watch', gold: 'Blackout' }, description: (n) => (n === 1 ? 'Solve a board.' : `Solve ${n} boards.`), icon: 'lightbulb-off-outline', thresholds: { bronze: 1, silver: 10, gold: 50 }, value: ({ solved }) => solved }), { id: 'every_size', title: 'Every Size', description: 'Solve a board of each size.', tier: 'silver', icon: 'grid', isUnlocked: ({ best }) => SIZES.every((size) => best[size] !== undefined) }]

const gameStats = createGameStats<StatsState, Bucket>({ key: 'lightsAchievements', defaultStats: DEFAULT_STATS, isValidStats, catalog: ACHIEVEMENT_CATALOG, getProfileStatsView })

function StatsSections({ profileId }: { profileId: string | null }) {
  const { solved, best } = getBucket(gameStats.useStats().stats, profileId, EMPTY)
  return (
    <>
      <StatSection label='OVERALL'>
        <StatRow label='Boards Solved' value={String(solved)} />
      </StatSection>
      <StatSection label='FEWEST PRESSES'>
        {SIZES.map((size) => (
          <StatRow key={size} label={`${size} by ${size}`} value={best[size] === undefined ? '-' : String(best[size])} />
        ))}
      </StatSection>
    </>
  )
}

function AchievementList({ profileId }: { profileId: string | null }) {
  const { stats, unlockedAchievements } = gameStats.useStats()
  const view = profileId ? getProfileStatsView(getBucket(stats, profileId, EMPTY)) : stats
  return <AchievementCatalogSection rows={getAchievementCatalogRows(ACHIEVEMENT_CATALOG, stats, view, unlockedAchievements, profileId)} />
}

export const lightsStats = { reducers: { lightsAchievements: gameStats.reducer }, actions: gameStats.actions, Provider: gameStats.Provider, useStats: gameStats.useStats, StatsSections, AchievementList }
