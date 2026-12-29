// How a game's records are kept: one bucket for the device and one for each profile.

export type WithProfiles<TBucket> = TBucket & { profiles: Record<string, TBucket> }

export const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0
export const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)

/** Whether a save is sound, the device's bucket and every profile's */
export const isValidFor = (value: unknown, isValidBucket: (bucket: unknown) => boolean): boolean => isRecord(value) && isValidBucket(value) && isRecord(value.profiles) && Object.values(value.profiles).every(isValidBucket)

/** Adds what was just played to the device's bucket, and to the bucket of each profile that played it. `add` is handed the seat's index in
 *  `profileIds`, or null for the device. */
export function addFor<TBucket extends object>(stats: WithProfiles<TBucket>, profileIds: readonly (string | null | undefined)[], empty: TBucket, add: (bucket: TBucket, index: number | null) => TBucket): WithProfiles<TBucket> {
  const played = profileIds.flatMap((id, index) => (id ? [[id, add(stats.profiles[id] ?? empty, index)] as const] : []))
  return { ...add(stats, null), profiles: { ...stats.profiles, ...Object.fromEntries(played) } }
}

/** A profile's records, or the device's (null) */
export const getBucket = <TBucket extends object>(stats: WithProfiles<TBucket>, profileId: string | null, empty: TBucket): TBucket => (profileId ? (stats.profiles[profileId] ?? empty) : stats)
