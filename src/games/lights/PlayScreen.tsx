import { useAutoPaperTheme } from '@rific/auto-paper'
import { useGatedAudioPool } from '@rific/feedback-press/audio'
import { liveplayActions, MatchChips, safeBack, SettingsDialog, useActiveRound, useGuideCovering, useProfileId, useRecordGame } from '@tastic/shell'
import { useEffect, useState } from 'react'
import { StyleSheet, useWindowDimensions, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useDispatch } from 'react-redux'

import { usePackSettings } from '@/shared/packSettings'
import { ResultCard } from '@/shared/ResultCard'
import { useScreenColor } from '@/shared/useScreenColor'

import { Light } from './components/Light'
import { deal, isSolved, press } from './engine'
import { DEFAULT_SETTINGS } from './settings'
import { applySolved, lightsStats } from './stats'

const WIN = require('../../../assets/sounds/win.wav')

const GAP = 10
const MOST_BOARD = 440
const SIDES = 20
// Clear of the shell's back and settings chips, in the top corners
const CHIPS = 72

export default function PlayScreen() {
  const dispatch = useDispatch()
  const { colors } = useAutoPaperTheme()
  const screenColor = useScreenColor()
  const { width, height } = useWindowDimensions()
  const { top, bottom } = useSafeAreaInsets()
  const profileId = useProfileId()
  const recordGame = useRecordGame(lightsStats.useStats().record)
  // A sound outside a button press, so it checks the player's Sound setting itself
  const playWin = useGatedAudioPool(WIN)
  // What the setup screen was left at, or the defaults for a link straight here
  const { size, scramble } = useActiveRound('lights', DEFAULT_SETTINGS).settings
  const { showScore } = usePackSettings()
  const [state, setState] = useState(() => deal(size, scramble))
  const [settingsOpen, setSettingsOpen] = useState(false)
  // How to Play is over the first board, and again when it's replayed from Settings
  const covered = useGuideCovering() || settingsOpen
  const solved = isSolved(state)

  // Tells the shell a round is on, which holds iOS's edge gestures back (Edge Guard in Settings)
  const playing = !solved && !covered
  useEffect(() => {
    dispatch(liveplayActions.setActivelyPlaying(playing))
    return () => {
      dispatch(liveplayActions.setActivelyPlaying(false))
    }
  }, [playing, dispatch])

  const onPress = (index: number) => {
    const after = press(state, index)
    setState(after)
    if (solved || !isSolved(after)) return
    playWin()
    recordGame((prev) => applySolved(prev, { size, moves: after.moves }, profileId))
  }

  const board = Math.min(width - SIDES * 2, height - top - bottom - CHIPS * 2, MOST_BOARD)
  const light = (board - GAP * (size - 1)) / size
  const moves = `${state.moves} ${state.moves === 1 ? 'press' : 'presses'}`

  return (
    <View style={[styles.screen, { backgroundColor: screenColor, paddingBottom: bottom }]}>
      {showScore && (
        <Text variant='titleMedium' style={[styles.moves, { color: colors.onSurfaceVariant, top: top + 20 }]}>
          {moves}
        </Text>
      )}
      <View style={[styles.board, { height: board, width: board }]}>
        {state.lit.map((on, i) => (
          <Light key={i} on={on} size={light} label={`Row ${Math.floor(i / size) + 1}, column ${(i % size) + 1}`} onPress={() => onPress(i)} />
        ))}
      </View>
      {solved && <ResultCard icon='lightbulb-off-outline' title='Lights Out' lines={[`Solved in ${moves}.`]} againLabel='Next Board' onAgain={() => setState(deal(size, scramble))} />}
      {/* The chips stay up: a press here is never a swipe near the corners */}
      <MatchChips playing={false} faceToFace={false} onBack={() => safeBack()} onSettings={() => setSettingsOpen(true)} />
      <SettingsDialog visible={settingsOpen} onDismiss={() => setSettingsOpen(false)} />
    </View>
  )
}

const styles = StyleSheet.create({
  board: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  moves: { alignSelf: 'center', position: 'absolute' },
  screen: { alignItems: 'center', flex: 1, justifyContent: 'center' }
})
