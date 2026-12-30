import { ACHIEVEMENT_CATALOG as LIGHTS } from '@/games/lights/stats'
import { ACHIEVEMENT_CATALOG as RALLY } from '@/games/rally/stats'
import { games, pack } from '@/pack'

describe('the games', () => {
  it("each have their own id and store keys, apart from the pack's", () => {
    const ids = games.map(({ id }) => id)
    const keys = [...Object.keys(pack.reducers ?? {}), ...games.flatMap(({ reducers }) => Object.keys(reducers))]
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('each explain themselves, by touch and at a computer', () => {
    for (const { guide } of games) for (const touch of [true, false]) expect(guide.getSteps({}, { touch, mode: 'vsCpu' }).length).toBeGreaterThan(0)
  })
})

it.each([
  ['Lights', LIGHTS],
  ['Rally', RALLY]
])("%s' achievements each have their own id", (_name, catalog) => {
  const ids = catalog.map(({ id }) => id)
  expect(new Set(ids).size).toBe(ids.length)
})
