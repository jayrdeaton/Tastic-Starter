import { type Direction, type KeyScheme, resolveSchemeDirection } from '@tastic/input'
import type { Seat } from '@tastic/shell'
import { useCallback, useEffect, useRef } from 'react'
import { Platform } from 'react-native'

/** The web's keyboard: which way each seat is holding, -1 for left, 1 for right and 0 for neither. Read it as the game steps. */
export function useHeldKeys(enabled: boolean, seats: readonly Seat[], schemes: Record<Seat, KeyScheme>): (seat: Seat) => -1 | 0 | 1 {
  const held = useRef<Record<Seat, Set<Direction>>>({ 1: new Set(), 2: new Set() })

  useEffect(() => {
    if (!enabled || Platform.OS !== 'web') return
    const { current } = held
    const find = (event: KeyboardEvent) => {
      const seat = seats.find((each) => resolveSchemeDirection(event, schemes[each]))
      return seat && { seat, direction: resolveSchemeDirection(event, schemes[seat]) as Direction }
    }
    const onDown = (event: KeyboardEvent) => {
      const key = find(event)
      if (!key) return
      // The arrows would scroll the page
      event.preventDefault()
      current[key.seat].add(key.direction)
    }
    const onUp = (event: KeyboardEvent) => {
      const key = find(event)
      if (key) current[key.seat].delete(key.direction)
    }
    // A key let go in another window never reports it
    const onClear = () => {
      current[1].clear()
      current[2].clear()
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    window.addEventListener('blur', onClear)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
      window.removeEventListener('blur', onClear)
      onClear()
    }
  }, [enabled, seats, schemes])

  return useCallback((seat) => {
    const keys = held.current[seat]
    return keys.has('left') === keys.has('right') ? 0 : keys.has('left') ? -1 : 1
  }, [])
}
