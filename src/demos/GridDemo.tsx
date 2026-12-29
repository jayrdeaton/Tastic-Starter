import { useAutoPaperTheme } from '@rific/auto-paper'
import { Pressable, SegmentedButtons } from '@rific/feedback-press'
import { cellKey, countReachableCells, distanceToNearestTarget, type GridCell } from '@tastic/grid'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

import { DemoPage, DemoSection } from './DemoPage'

const GRID = { cols: 9, rows: 7 }
const CELLS: readonly GridCell[] = Array.from({ length: GRID.cols * GRID.rows }, (_, i) => ({ x: i % GRID.cols, y: Math.floor(i / GRID.cols) }))
const START: GridCell = { x: 1, y: 3 }
const WALLS = ['4,1', '4,2', '4,3', '4,4']

type Tool = 'wall' | 'start'

/** Walls to put up and a start to move, with each cell's distance worked out by the package's flood fill */
export function GridDemo() {
  const { colors } = useAutoPaperTheme()
  const [walls, setWalls] = useState<ReadonlySet<string>>(new Set(WALLS))
  const [start, setStart] = useState(START)
  const [tool, setTool] = useState<Tool>('wall')

  const onPress = (cell: GridCell) => {
    const key = cellKey(cell)
    if (key === cellKey(start)) return
    if (tool === 'start') {
      if (!walls.has(key)) setStart(cell)
      return
    }
    setWalls((before) => new Set(before.has(key) ? [...before].filter((wall) => wall !== key) : [...before, key]))
  }

  return (
    <DemoPage title='Grid'>
      <DemoSection title='Distance' body='Each number is how many steps a cell is from the start, going round the walls (distanceToNearestTarget).'>
        <SegmentedButtons
          value={tool}
          onValueChange={(value) => setTool(value as Tool)}
          buttons={[
            { value: 'wall', label: 'Walls', icon: 'wall' },
            { value: 'start', label: 'Move Start', icon: 'flag-outline' }
          ]}
        />
        <View style={styles.grid}>
          {CELLS.map((cell) => {
            const key = cellKey(cell)
            const wall = walls.has(key)
            const isStart = key === cellKey(start)
            const steps = wall ? null : distanceToNearestTarget(cell, GRID, walls, new Set([cellKey(start)]))
            const text = isStart ? 'Start' : wall ? 'Wall' : steps === null ? 'Cut off' : `${steps} ${steps === 1 ? 'step' : 'steps'}`
            return (
              <Pressable key={key} onPress={() => onPress(cell)} accessibilityRole='button' accessibilityLabel={`Column ${cell.x + 1}, row ${cell.y + 1}: ${text}`} style={[styles.cell, { backgroundColor: isStart ? colors.primary : wall ? colors.outline : colors.surfaceVariant }]}>
                {!wall && (
                  <Text variant='labelMedium' style={{ color: isStart ? colors.onPrimary : colors.onSurfaceVariant }}>
                    {isStart ? 0 : (steps ?? '')}
                  </Text>
                )}
              </Pressable>
            )
          })}
        </View>
        <Text variant='bodyMedium' style={{ color: colors.onSurface }}>
          {`${countReachableCells(start, GRID, walls)} of ${CELLS.length} cells can be reached (countReachableCells).`}
        </Text>
      </DemoSection>
    </DemoPage>
  )
}

const styles = StyleSheet.create({
  cell: { alignItems: 'center', aspectRatio: 1, borderRadius: 6, justifyContent: 'center', width: `${100 / GRID.cols - 1}%` },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: '1%', rowGap: 4 }
})
