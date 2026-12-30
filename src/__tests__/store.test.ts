import { GUIDE_VERSION, selectGuideVersionSeen } from '@/games/lights/guide'

type StoreModule = typeof import('@/pack')
type AsyncStorageModule = typeof import('@react-native-async-storage/async-storage')
type AsyncStorage = AsyncStorageModule['default']

// redux-persist keeps each slice as its own JSON string inside the root blob.
const rootBlob = (slices: Record<string, unknown>) => JSON.stringify(Object.fromEntries([...Object.entries(slices), ['_persist', { version: -1, rehydrated: true }]].map(([key, value]) => [key, JSON.stringify(value)])))

// The real pack store (pack.ts), loaded fresh against the in-memory AsyncStorage mock, so this checks the key the
// actual persistConfig reads and writes, not a copy of the config.
async function launch(items: Record<string, string>) {
  let loaded: StoreModule | undefined
  let storage: AsyncStorage | undefined
  jest.isolateModules(() => {
    // The official mock is a plain CommonJS object (module.exports = the mock), with no `default`.
    storage = require('@react-native-async-storage/async-storage') as AsyncStorage
    // Its multiSet writes before its first await, so storage is seeded before the store reads it.
    void storage.multiSet(Object.entries(items))
    loaded = require('@/pack') as StoreModule
  })
  const { persistor, store } = loaded as StoreModule
  await new Promise<void>((resolve) => {
    if (persistor.getState().bootstrapped) resolve()
    else persistor.subscribe(() => persistor.getState().bootstrapped && resolve())
  })
  // Drains redux-persist's write queue, so the root blob is written and no timer outlives the test.
  await persistor.flush()
  return { store, storage: storage as AsyncStorage }
}

// Every key saved in the root entry. Never rename one or change the prefix once the pack ships: every player would
// start over. The shell's own keys, and each game's.
const SAVED_KEYS = ['appSettings', 'haptic', 'keepAwake', 'lightsAchievements', 'lightsControls', 'lightsGuide', 'lightsSettings', 'opponent', 'packSettings', 'profileSelection', 'profiles', 'rallyAchievements', 'rallyControls', 'rallyGuide', 'rallySettings', 'seatColors', 'sound', 'theme']

// On the web every Tastic game can share one site's localStorage, where redux-persist's default prefix
// would make this pack's state the same persist:root every game writes.
describe("the pack store's storage key", () => {
  it('writes its state under its own prefix, tastic-starter:root, and nothing else', async () => {
    const { storage } = await launch({})

    expect(await storage.getAllKeys()).toEqual(['tastic-starter:root'])
  })

  it('saves exactly its keys, never liveplay', async () => {
    const { storage } = await launch({})
    const saved = Object.keys(JSON.parse((await storage.getItem('tastic-starter:root')) ?? '{}')).filter((key) => key !== '_persist')

    expect(saved.sort()).toEqual(SAVED_KEYS)
    expect(saved).not.toContain('liveplay')
  })

  it('reads its state back from tastic-starter:root on the next launch', async () => {
    const { store } = await launch({ 'tastic-starter:root': rootBlob({ lightsGuide: { versionSeen: GUIDE_VERSION } }) })

    expect(selectGuideVersionSeen(store.getState())).toBe(GUIDE_VERSION)
  })

  it('leaves a save under persist:root unread and in place', async () => {
    const oldSave = rootBlob({ lightsGuide: { versionSeen: GUIDE_VERSION } })
    const { storage, store } = await launch({ 'persist:root': oldSave })

    expect(selectGuideVersionSeen(store.getState())).toBe(0)
    expect(await storage.getItem('persist:root')).toBe(oldSave)
  })
})
