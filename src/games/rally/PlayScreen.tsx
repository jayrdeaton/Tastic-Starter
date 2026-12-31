import { useAutoPaperTheme } from '@rific/auto-paper'
import { ConfirmDialog } from '@rific/dialogs'
import { useBackgroundPause } from '@tastic/core'
import { useQuitConfirmation } from '@tastic/hud'
import { humanSeatsFor, liveplayActions, MatchChips, safeBack, type Seat, SettingsDialog, useActiveRound, useAtComputer, useBackBlock, useGuideCovering, useProfiles } from '@tastic/shell'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useDispatch } from 'react-redux'

import { usePackSettings } from '@/shared/packSettings'
import { usePickedColors } from '@/shared/pickedColors'
import { ResultCard } from '@/shared/ResultCard'
import { useScreenColor } from '@/shared/useScreenColor'

import { CourtHost } from './components/CourtHost'
import { PaddleZone } from './components/PaddleZone'
import { COURT } from './engine'
import { useMatchEnd } from './hooks/useMatchEnd'
import { useRally } from './hooks/useRally'
import { DEFAULT_SETTINGS } from './settings'

const MARGIN = 12

export default function PlayScreen() {
  const dispatch = useDispatch()
  const { colors } = useAutoPaperTheme()
  const picked = usePickedColors()
  const screenColor = useScreenColor()
  const { width, height } = useWindowDimensions()
  const insets = useSafeAreaInsets()
  const atComputer = useAtComputer()
  const { profiles, lastSelected } = useProfiles()
  // What the setup screen was left at, or the defaults against the CPU for a link straight here
  const { mode, settings } = useActiveRound('rally', DEFAULT_SETTINGS)
  const seats = useMemo(() => humanSeatsFor(mode), [mode])
  const { showScore } = usePackSettings()
  const cpuLevel = mode === 'vsCpu' ? settings.cpuLevel : null

  // Everything that holds the match: Settings, Quit Match?, the app going to the background, and the How to Play cards
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [underway, setUnderway] = useState(false)
  const { confirmVisible, requestBack, cancelBack } = useQuitConfirmation(() => underway, safeBack)
  const guideCovering = useGuideCovering()
  const { backgroundPaused, resume } = useBackgroundPause(() => underway && !settingsOpen && !confirmVisible && !guideCovering)
  const paused = settingsOpen || confirmVisible || backgroundPaused || guideCovering

  const { scores, winner, bounces, longestRally, serving, ballX, ballY, paddle1, paddle2, slideTo, restart } = useRally({ rules: settings, cpuLevel, seats, schemes: settings.controlScheme, paused })
  useMatchEnd({ bounces, scores, winner, longestRally, cpuLevel, seats })

  // There's something to lose from the first hit to the last point
  const nowUnderway = winner === null && (bounces > 0 || scores[1] + scores[2] > 0)
  if (nowUnderway !== underway) setUnderway(nowUnderway)
  // Android's back and the browser's ask too, and this leaves past that
  const quit = useBackBlock(nowUnderway, requestBack)

  // Tells the shell the ball is in play, which holds iOS's edge gestures back (Edge Guard in Settings)
  const live = winner === null && !paused && !serving
  useEffect(() => {
    dispatch(liveplayActions.setActivelyPlaying(live))
    return () => {
      dispatch(liveplayActions.setActivelyPlaying(false))
    }
  }, [live, dispatch])

  const scale = Math.min((width - MARGIN * 2) / COURT.width, (height - insets.top - insets.bottom - MARGIN * 2) / COURT.height)
  const left = (width - COURT.width * scale) / 2
  const slide = useCallback((seat: Seat, x: number) => slideTo(seat, (x - left) / scale), [slideTo, left, scale])

  // The paddles and the winner's trophy are in the players' colors as picked. A score is text, so it's in the theme's, which is made from
  // the same two (its primary and secondary) in a shade that reads.
  const seatColors = { 1: picked.primary, 2: picked.secondary }
  const nameOf = (seat: Seat) => (seat === 2 && cpuLevel ? 'CPU' : (profiles.find(({ id }) => id === lastSelected[seat])?.name ?? `Player ${seat}`))
  const zoneLabel = (seat: Seat) => `${nameOf(seat)}: ${scores[seat]}. Drag to slide the paddle.`
  // Two people at a phone or a tablet sit at either end of it, so the far one's score faces them
  const faceToFace = seats.length === 2 && !atComputer

  return (
    <View style={[styles.screen, { backgroundColor: screenColor, paddingBottom: insets.bottom, paddingTop: insets.top }]}>
      <CourtHost scale={scale} ballX={ballX} ballY={ballY} paddles={{ 1: paddle1, 2: paddle2 }} colors={{ floor: colors.surfaceVariant, line: colors.outline, ball: colors.onSurface, seats: seatColors }} />
      {/* Over the whole screen, not just the court, so a thumb can rest beside it */}
      <View style={StyleSheet.absoluteFill}>
        {seats.length === 2 && (
          <PaddleZone enabled={!paused && winner === null} followsMouse={false} onSlide={(x) => slide(2, x)} label={zoneLabel(2)}>
            {showScore && <Score seat={2} value={scores[2]} color={colors.secondary} turned={faceToFace} />}
          </PaddleZone>
        )}
        <PaddleZone enabled={!paused && winner === null} followsMouse={atComputer && seats.length === 1} onSlide={(x) => slide(1, x)} label={zoneLabel(1)}>
          {showScore && seats.length === 1 && <Score seat={2} value={scores[2]} color={colors.secondary} />}
          {showScore && <Score seat={1} value={scores[1]} color={colors.primary} />}
        </PaddleZone>
      </View>
      {winner && <ResultCard icon='trophy-outline' title={`${nameOf(winner)} Wins`} color={seatColors[winner]} lines={[`${scores[1]} to ${scores[2]}`, `Longest rally: ${longestRally}`]} againLabel='Play Again' onAgain={restart} />}
      <ConfirmDialog visible={confirmVisible} icon='exit-run' title='Quit Match?' message={`It's ${scores[1]} to ${scores[2]}. This match won't count.`} confirmLabel='Quit' cancelLabel='Keep Playing' destructive onConfirm={quit} onCancel={cancelBack} />
      <ConfirmDialog visible={backgroundPaused && !confirmVisible} icon='pause' title='Paused' message={`${scores[1]} to ${scores[2]}`} confirmLabel='Resume' cancelLabel='Quit' onConfirm={resume} onCancel={quit} />
      <MatchChips playing={live} faceToFace={faceToFace} onBack={requestBack} onSettings={() => setSettingsOpen(true)} />
      <SettingsDialog visible={settingsOpen} onDismiss={() => setSettingsOpen(false)} />
    </View>
  )
}

/** A player's score, faint on their side of the center line, clear of the paddles */
function Score({ seat, value, color, turned = false }: { seat: Seat; value: number; color: string; turned?: boolean }) {
  return (
    <View pointerEvents='none' style={[styles.score, seat === 2 && styles.above]}>
      <Text allowFontScaling={false} style={[styles.number, { color }, turned && styles.turned]}>
        {value}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  above: { justifyContent: 'flex-end' },
  number: { fontSize: 96, fontVariant: ['tabular-nums'], fontWeight: '800', opacity: 0.35 },
  score: { alignItems: 'center', flex: 1, paddingVertical: 20 },
  screen: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  turned: { transform: [{ rotate: '180deg' }] }
})
