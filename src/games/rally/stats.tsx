import { type AchievementDefinition, getAchievementCatalogRows, tieredFamily } from '@tastic/achievements'
import { AchievementCatalogSection, StatRow, StatSection } from '@tastic/hud/chrome'
import { createGameStats, type Seat } from '@tastic/shell'

import { addFor, getBucket, isCount, isRecord, isValidFor, type WithProfiles } from '@/shared/stats'

import type { CpuLevel } from './cpu'

export interface Bucket {
  matches: number
  /** The most hits in one rally */
  longestRally: number
  /** Wins against the CPU, by level */
  beaten: Partial<Record<CpuLevel, number>>
}

export type StatsState = WithProfiles<Bucket>

export interface MatchResult {
  winner: Seat
  longestRally: number
  /** The CPU's level, or null between two people */
  cpuLevel: CpuLevel | null
}

const EMPTY: Bucket = { matches: 0, longestRally: 0, beaten: {} }
export const DEFAULT_STATS: StatsState = { ...EMPTY, profiles: {} }

const LEVELS: readonly { level: CpuLevel; label: string }[] = [
  { level: 'easy', label: 'Easy' },
  { level: 'medium', label: 'Medium' },
  { level: 'hard', label: 'Hard' }
]

const isValidBucket = (value: unknown): boolean => isRecord(value) && isCount(value.matches) && isCount(value.longestRally) && isRecord(value.beaten) && Object.values(value.beaten).every(isCount)
export const isValidStats = (value: unknown): value is StatsState => isValidFor(value, isValidBucket)

const getProfileStatsView = (bucket: Bucket): StatsState => ({ ...bucket, profiles: {} })

/** The match counts once on the device, and on each seat's profile */
export const applyMatch = (stats: StatsState, { winner, longestRally, cpuLevel }: MatchResult, profileIds: Partial<Record<Seat, string>>): StatsState =>
  addFor(stats, [profileIds[1], profileIds[2]], EMPTY, ({ matches, longestRally: best, beaten }) => ({
    matches: matches + 1,
    longestRally: Math.max(best, longestRally),
    // Against the CPU only seat 1 is a person, so a win there is that player's
    beaten: cpuLevel && winner === 1 ? { ...beaten, [cpuLevel]: (beaten[cpuLevel] ?? 0) + 1 } : beaten
  }))

// Never rename an id once the game ships: unlocks are saved under them
export const ACHIEVEMENT_CATALOG: AchievementDefinition<StatsState>[] = [...tieredFamily<StatsState>({ id: 'rally', titles: { bronze: 'Warmed Up', silver: 'Steady Hands', gold: 'Never Miss' }, description: (n) => `Reach ${n} hits in one rally.`, icon: 'table-tennis', thresholds: { bronze: 10, silver: 25, gold: 50 }, value: ({ longestRally }) => longestRally }), ...LEVELS.map(({ level, label }, i) => ({ id: `beat_${level}`, title: `Beat ${label}`, description: `Win a match against the CPU on ${label}.`, tier: (['bronze', 'silver', 'gold'] as const)[i], icon: 'robot-outline', isUnlocked: ({ beaten }: StatsState) => (beaten[level] ?? 0) > 0 }))]

const gameStats = createGameStats<StatsState, Bucket>({ key: 'rallyAchievements', defaultStats: DEFAULT_STATS, isValidStats, catalog: ACHIEVEMENT_CATALOG, getProfileStatsView })

function StatsSections({ profileId }: { profileId: string | null }) {
  const { matches, longestRally, beaten } = getBucket(gameStats.useStats().stats, profileId, EMPTY)
  return (
    <>
      <StatSection label='OVERALL'>
        <StatRow label='Matches Played' value={String(matches)} />
        <StatRow label='Longest Rally' value={String(longestRally)} />
      </StatSection>
      <StatSection label='WINS AGAINST THE CPU'>
        {LEVELS.map(({ level, label }) => (
          <StatRow key={level} label={label} value={String(beaten[level] ?? 0)} />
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

export const rallyStats = { reducers: { rallyAchievements: gameStats.reducer }, actions: gameStats.actions, Provider: gameStats.Provider, useStats: gameStats.useStats, StatsSections, AchievementList }
