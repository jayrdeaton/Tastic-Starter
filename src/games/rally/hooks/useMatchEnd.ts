import { useVibration } from '@rific/feedback-press'
import { useGatedAudioPool } from '@rific/feedback-press/audio'
import { broadcastDeviceUnlocks } from '@tastic/achievements'
import { type Seat, useProfiles, useUnlockToasts } from '@tastic/shell'
import { useEffect, useRef } from 'react'

import { applyMatch, type MatchResult, rallyStats } from '../stats'

const BOUNCE = require('../../../../assets/sounds/bounce.wav')
const GOAL = require('../../../../assets/sounds/goal.wav')
const WIN = require('../../../../assets/sounds/win.wav')
const LOSS = require('../../../../assets/sounds/loss.wav')

interface Match {
  bounces: number
  scores: Record<Seat, number>
  winner: Seat | null
  longestRally: number
  cpuLevel: MatchResult['cpuLevel']
  seats: readonly Seat[]
}

/** A match's sounds and buzzes, and its result: recorded once for everyone who played, with a toast for each achievement it unlocks */
export function useMatchEnd(match: Match) {
  const { bounces, scores, winner } = match
  const vibration = useVibration()
  const { profiles, lastSelected } = useProfiles()
  const { record } = rallyStats.useStats()
  const showUnlocks = useUnlockToasts()
  // These check the player's Sound setting themselves
  const playBounce = useGatedAudioPool(BOUNCE)
  const playGoal = useGatedAudioPool(GOAL)
  const playWin = useGatedAudioPool(WIN)
  const playLoss = useGatedAudioPool(LOSS)

  const finish = ({ longestRally, cpuLevel, seats }: Match, won: Seat) => {
    if (cpuLevel && won === 2) playLoss()
    else playWin()
    const ids: Partial<Record<Seat, string>> = {}
    for (const seat of seats) {
      const id = lastSelected[seat]
      if (id) ids[seat] = id
    }
    const unlocked = record((prev) => applyMatch(prev, { winner: won, longestRally, cpuLevel }, ids), ids)
    const names = Object.fromEntries(seats.map((seat) => [seat, profiles.find(({ id }) => id === ids[seat])?.name]))
    showUnlocks(broadcastDeviceUnlocks(seats, unlocked.profiles, unlocked.device, ids), seats, names)
  }

  // What the effects below need, as of the latest render, so they run only when the match changes
  const latest = useRef({ match, finish, vibration, playBounce, playGoal })
  useEffect(() => {
    latest.current = { match, finish, vibration, playBounce, playGoal }
  })

  useEffect(() => {
    if (bounces === 0) return
    latest.current.vibration.short()
    latest.current.playBounce()
  }, [bounces])

  const points = scores[1] + scores[2]
  useEffect(() => {
    if (points > 0) latest.current.playGoal()
  }, [points])

  useEffect(() => {
    if (winner) latest.current.finish(latest.current.match, winner)
  }, [winner])
}
