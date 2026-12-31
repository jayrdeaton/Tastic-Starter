// Every @tastic package, for Home's list (PackageList) and each one's own page (PackagePage). A package that's installed here also has a
// live example, in live/index.ts.

export interface PackageEntry {
  /** After @tastic/, and its page's address */
  name: string
  title: string
  icon: string
  /** One line, on Home */
  summary: string
  /** What it is and when to reach for it */
  about: string
  features: readonly string[]
  /** What to install beside it, for one that isn't here */
  install?: string
  usage: string
  /** Its repository under github.com/jayrdeaton */
  repo: string
}

// Core first, since the rest build on it, then by name, as Rific Starter lists its own
export const INSTALLED: readonly PackageEntry[] = [
  {
    name: 'core',
    title: 'Core',
    icon: 'cube-outline',
    summary: 'The foundation: vectors, a game loop and pausing in the background',
    about: 'What every other @tastic package builds on. Small pieces with no opinion about your game: 2D vectors, a loop that copes with dropped frames, and what kind of device it is running on.',
    features: ['Vec2 with add, subtract, scale, distance, dot and normalize', 'useGameLoop, once a frame, with a time step that never jumps', 'A fixed simulation step, on the JS or the UI thread', 'useBackgroundPause, which holds a match until the player is back', 'Touch or computer, and face to face or side by side', 'A math-only entry with no imports, @tastic/core/math'],
    usage: `import { useGameLoop } from '@tastic/core'

// dt is 1 for one frame at 60 a second, so speed is the same on every screen
useGameLoop((dt) => {
  x.set(x.get() + speed * dt)
}, { enabled: !paused })`,
    repo: 'React-Native-Game-Core'
  },
  {
    name: 'achievements',
    title: 'Achievements',
    icon: 'trophy-outline',
    summary: 'Achievements and records worked out from your own stats',
    about: 'You keep whatever stats suit your game, and each achievement is a question asked of them. It works out what has been unlocked, by whom, and what is new since the last game. It draws nothing itself: hud has the rows.',
    features: ['Bronze, silver and gold from one line and three numbers', 'Progress toward the ones still locked', 'Unlocks for each player, and for the device', 'Wins, losses, draws and win rates', 'Winning streaks and days in a row', 'Saved with the rest of your store, and checked when it loads'],
    usage: `import { tieredFamily } from '@tastic/achievements'

export const CATALOG = tieredFamily<MyStats>({
  id: 'wins',
  titles: { bronze: 'Winner', silver: 'Big Winner', gold: 'Champion' },
  description: (n) => \`Win \${n} games.\`,
  icon: 'trophy',
  thresholds: { bronze: 1, silver: 3, gold: 5 },
  value: (stats) => stats.wins
})`,
    repo: 'React-Native-Game-Achievements'
  },
  {
    name: 'edge-guard',
    title: 'Edge Guard',
    icon: 'shield-outline',
    summary: 'Stops an edge swipe from leaving the game',
    about: 'A swipe that starts at the edge of the screen can go home or pull down notifications in the middle of a game. With this on, the first one is held and only a second goes through. It starts off, as a setting for players who want it.',
    features: ['iOS: the top and bottom edges, through a config plugin and a hook', 'Android: every edge, by hiding the system bars on the play screen', 'Takes effect at once on iOS, with no restart', 'Nothing to do on the web'],
    usage: `// app.json: "plugins": ["@tastic/edge-guard"], then a new native build
import { edgeGuardScreenOptions, useEdgeGestureGuard } from '@tastic/edge-guard'

// iOS, while the game is being played
useEdgeGestureGuard(settings.edgeGuard && playing)

// Android, on the play screen
<Stack.Screen name='play' options={edgeGuardScreenOptions(settings.edgeGuard)} />`,
    repo: 'React-Native-Edge-Guard'
  },
  {
    name: 'grid',
    title: 'Grid',
    icon: 'grid',
    summary: 'Cells, neighbors and distances for games on a board',
    about: 'The coordinate math of a board game: which cell a finger is on, what is next to it, and whether one cell can be reached from another around the walls.',
    features: ['Points to cells and back', 'Steps, neighbors and the edges of the board', 'Boards that wrap around', 'How many cells can be reached from here', 'The shortest way to the nearest target'],
    usage: `import { cellKey, computeGridSize, distanceToNearestTarget, isInBounds, stepCell } from '@tastic/grid'

const grid = computeGridSize(320, 320, 32) // { cols: 10, rows: 10 }
const walls = new Set(['3,3', '3,4', '3,5'])

const next = stepCell({ x: 2, y: 4 }, 'right')
const legal = isInBounds(next, grid) && !walls.has(cellKey(next))

// null when it can't be reached
const steps = distanceToNearestTarget({ x: 0, y: 0 }, grid, walls, new Set(['5,5']))`,
    repo: 'React-Native-Game-Grid'
  },
  {
    name: 'hud',
    title: 'HUD',
    icon: 'view-dashboard-outline',
    summary: 'Dialogs, menus, pickers and gauges for a shared screen',
    about: "The controls around a game. Menus open in place instead of over the whole screen, so one player's open menu never stops the other.",
    features: ["Menus and color pickers that stay in a player's own part of the screen", 'Settings, as a dialog or a full page', 'Quit, pause and result cards', 'How to Play cards', 'Rows for stats and achievements', 'lazySkia, which loads Skia on the web only when it is needed'],
    usage: `import { ConfirmDialog } from '@tastic/hud'

<ConfirmDialog
  visible={asking}
  icon='exit-run'
  title='Quit Match?'
  message="This match won't count."
  confirmLabel='Quit'
  cancelLabel='Keep Playing'
  destructive
  onConfirm={quit}
  onCancel={() => setAsking(false)}
/>`,
    repo: 'React-Native-Hud'
  },
  {
    name: 'input',
    title: 'Input',
    icon: 'gesture-swipe',
    summary: 'Swipes, drags, flicks, keys and tilt, turned into moves',
    about: 'Turns what a player does into what the game needs to know. A swipe and a key press both come out as the same direction, so the rules never ask where a move came from.',
    features: ['Swipes into up, down, left or right, with a dead zone', 'Keys for up to four people: WASD, arrows, IJKL and the number pad', 'Pull back or push to aim, with power', 'Flick to throw, by how fast the finger let go', 'A tap told apart from the start of a drag', 'Tilt (@tastic/input/tilt), which needs expo-sensors, not installed here'],
    usage: `import { computeAimVector, KEY_SCHEMES, resolveKeyDirection, resolveSwipeDirection } from '@tastic/input'

// Both are 'up', 'down', 'left', 'right' or null
const swiped = resolveSwipeDirection({ x: dx, y: dy }, 24)
const pressed = resolveKeyDirection(event.key, KEY_SCHEMES.wasd)

// Pull back to shoot: full power at 120 points, 500 the most speed
const { velocity, power } = computeAimVector({ x: dx, y: dy }, 120, 500, -1)`,
    repo: 'React-Native-Game-Input'
  },
  {
    name: 'physics',
    title: 'Physics',
    icon: 'atom',
    summary: 'Collisions, bounces, friction, springs and gravity wells',
    about: '2D physics for arcade games, as plain functions. Hand them a position and a velocity and they hand back new ones, so they fit any loop, and they run on the UI thread too.',
    features: ['Circles against circles, rectangles and rounded corners', 'Bounces off walls, with as much spring as you like', 'Two bodies colliding, with momentum kept', 'Friction that is the same at any frame rate', 'Gravity wells that pull or push, and damped springs', 'A cap on speed'],
    usage: `import { applyFriction, reflectCircleInRoundedRect } from '@tastic/physics'

const bounds = { minX: 0, minY: 0, maxX: 300, maxY: 180 }

const slowed = applyFriction(velocity, 0.995, dt)
const next = { x: position.x + slowed.x * dt, y: position.y + slowed.y * dt }
// Radius 14, corners 16, and nine tenths of the speed kept
const puck = reflectCircleInRoundedRect(next, slowed, 14, bounds, 16, 0.9)`,
    repo: 'React-Native-Game-Physics'
  },
  {
    name: 'profile',
    title: 'Profile',
    icon: 'account-circle-outline',
    summary: 'Players: a name, a color and a tag for each',
    about: 'Who is playing. Each person saves a name, a color and a short tag or an emoji, then picks themselves for a seat. Anything else about a player stays in your game, under their id.',
    features: ['ProfileChip, a player at a glance', "ProfilePicker, a seat's button and menu", 'Screens for the list of players and for editing one', 'Favorites first, then by name', 'Players shared between your games on one iPhone, through an App Group'],
    usage: `import { ProfileChip, ProfilePicker } from '@tastic/profile'

<ProfileChip profile={amy} size={40} />

<ProfilePicker
  idPrefix='p1'
  host={host} // hud's usePopoverHost()
  profiles={profiles}
  selectedId={selectedId}
  color={color}
  dark={dark}
  guestLabel='P1'
  onSelect={(profile) => select(profile?.id ?? null)}
/>`,
    repo: 'React-Native-Game-Profile'
  },
  {
    name: 'shell',
    title: 'Shell',
    icon: 'application-outline',
    summary: 'The app around a game: setup, players, stats, settings and the store',
    about: 'Everything around a pack of games that is the same in each one. A pack describes itself and its games, and the shell draws every screen but the play screens.',
    features: ['Setup screens, Profiles, Stats and a full-page Settings', 'One saved Redux store, built from the pack and its games', "The theme, made from the two seats' colors", 'How to Play cards, over the board the first time', 'Achievement toasts, and updates that wait for the game to end', 'Titles, descriptions and link previews for the web build'],
    usage: `import { createPackStore, RootLayout, type PackDefinition } from '@tastic/shell'

export const pack: PackDefinition = {
  name: 'My Game',
  wordmark: ['My', 'Game'],
  colorCaption: 'My Game only',
  games: [myGame],
  seatColors: { 1: '#2196f3', 2: '#f44336' },
  HeroTitle,
  otaVersion: '1'
}
export const { store, persistor } = createPackStore(pack, { keyPrefix: 'my-game:' })

// src/app/_layout.tsx
<RootLayout pack={pack} store={store} persistor={persistor} />`,
    repo: 'React-Native-Game-Shell'
  },
  {
    name: 'split-screen',
    title: 'Split Screen',
    icon: 'view-split-horizontal',
    summary: 'A part of the screen for each of two to four players',
    about: 'Lays out one screen for several people. Two people across a phone from each other each get their own side the right way up, and two at a computer sit next to each other.',
    features: ['Face to face, with the far side turned around', 'Side by side, when the window is wider than it is tall', 'A fade between the two when the screen turns', 'A row in the middle that both players share', 'Four corners for a party of three or four'],
    usage: `import { useOrientationState } from '@tastic/core'
import { DualZoneLayout, useDualZoneLayout } from '@tastic/split-screen'

const { orientationMode, p1OnRight, upsideDown, resolved } = useOrientationState()
const layout = useDualZoneLayout(orientationMode, p1OnRight, resolved, upsideDown)

<DualZoneLayout {...layout} p1={<Player1 />} p2={<Player2 />} shared={<Shared />} />`,
    repo: 'React-Native-Split-Screen'
  },
  {
    name: 'sprites',
    title: 'Sprites',
    icon: 'creation',
    summary: 'Fireworks, portals, gravity wells, pickups and rings',
    about: 'Effects and shapes that more than one game wants. Fireworks draws with SVG. The rest are Skia and take shared values, so they move without rendering again.',
    features: ['Fireworks, for a win', 'Portals in three looks: vortex, rift and warp', 'A gravity well that pulls in or pushes out', 'Pickups, obstacles, goals and celebration rings', 'Rink markings and score wedges for hockey'],
    usage: `import { Canvas } from '@shopify/react-native-skia'
import { Fireworks } from '@tastic/sprites/fireworks'
import { Portal, usePortalProgress } from '@tastic/sprites/portal'

<Fireworks colors={['#2196f3', '#f44336']} dark={dark} />

const progress = usePortalProgress()
<Canvas style={{ width: 200, height: 200 }}>
  <Portal variant='vortex' x={x} y={y} radius={radius} color={color} progress={progress} />
</Canvas>`,
    repo: 'React-Native-Sprites'
  }
]

// Bigger pieces that only some games need, so a new game doesn't carry them. The engines made for one game alone
// (cardtastic-engine, hexfleet-engine) aren't listed.
export const OPTIONAL: readonly PackageEntry[] = [
  {
    name: 'cards',
    title: 'Cards',
    icon: 'cards-outline',
    summary: 'Playing cards: faces, backs, court figures and suits',
    about: 'Everything it takes to draw a deck of cards, and none of the rules. It paints in whatever colors you give it.',
    features: ['Four styles of face: compact, numeric, decorated and tarot', "Card backs in your colors, with room for a player's tag", 'Jokers', 'One width that sizes every card on the table', 'The offsets a fanned pile needs'],
    install: 'npx expo install @tastic/cards react-native-svg',
    usage: `import { CardBack, CardFace, CardSizeProvider, useCardSize } from '@tastic/cards'

function PlayingCard({ card, colors }) {
  const { width, height } = useCardSize()
  return card.faceUp
    ? <CardFace card={card} colors={colors} width={width} height={height} />
    : <CardBack colors={colors} width={width} height={height} />
}

<CardSizeProvider width={64}>
  <PlayingCard card={{ id: 'ah', suit: 'hearts', rank: 1, faceUp: true }} colors={colors} />
</CardSizeProvider>`,
    repo: 'React-Native-Cards'
  },
  {
    name: 'map',
    title: 'Map',
    icon: 'map-outline',
    summary: 'True-size maps on MapLibre, moved by the game',
    about: 'A map the game moves itself, on phones and the web. Shapes keep their real size and outline wherever they are dragged, which an ordinary flat map does not do.',
    features: ['Light and dark styles, with a fallback offline', 'Shapes and lines drawn from props, or straight from the UI thread', 'A globe as well as a flat map', 'Pan and pinch about the fingers, and the scroll wheel', 'The geography math by itself, @tastic/map/geo'],
    install: 'npx expo install @tastic/map @maplibre/maplibre-react-native maplibre-gl expo-asset expo-file-system',
    usage: `import { featureColor, MapSurface, useMapStyle } from '@tastic/map'

const mapStyle = useMapStyle(dark, background) // null until it has loaded
const camera = useSharedValue(startCamera) // the map goes wherever this says

{mapStyle && (
  <MapSurface
    mapStyle={mapStyle}
    camera={camera}
    startCamera={startCamera}
    sources={sources}
    width={width}
    height={height}
  />
)}`,
    repo: 'React-Native-Game-Map'
  },
  {
    name: 'shooter',
    title: 'Shooter',
    icon: 'crosshairs',
    summary: 'An engine for wave shooters: shots, foes, lives and waves',
    about: 'The whole simulation of a wave shooter, driven by one config of your own numbers. It draws nothing: your game reads the world each frame and paints it.',
    features: ['Waves that fly in and sway, and bosses in parts', 'Foes that dive, blink, guard and home in', 'Fire that shoots by itself, lives, armor and pickups', 'Gear to swap in the middle of a run', 'The same code in tests and on the UI thread'],
    install: 'npm install @tastic/shooter',
    usage: `import { fieldLayout } from '@tastic/shooter'
import { TouchInputLayer, useShooterWorld } from '@tastic/shooter/react'

const { world, frameTick, input, newRun } = useShooterWorld({
  config: CONFIG, // the field, the player, the foes and the waves
  paused,
  onEvents: (events, hud) => setHud(hud) // score, lives, wave
})
const layout = fieldLayout(width, height, insets, CONFIG.field.width, CONFIG.field.height)

<Playfield world={world} frameTick={frameTick} layout={layout} />`,
    repo: 'React-Native-Game-Shooter'
  },
  {
    name: 'wood',
    title: 'Wood',
    icon: 'tree-outline',
    summary: 'Stained wood, wooden dialogs and buttons, and glass marbles',
    about: "Makes a whole game look like a wooden toy. The table, dialogs, buttons and dials turn to wood, stained in the player's own color, and there is a glass marble that really rolls. You bring the photos of wood.",
    features: ['Plugs straight into the shell: table, dialogs, buttons, menus and dials', 'A wood picker for Settings', 'make-grains, which prepares your photos (on a Mac)', 'Marbles in SVG, and in Skia from @tastic/wood/skia'],
    install: 'npm install @tastic/wood',
    usage: `import { FramedPaper, INK, KnobButton, registerGrains, TableRoot, Tabletop, TileButton, woodReducer, WoodSettings } from '@tastic/wood'

registerGrains([{ id: 'oak', label: 'Oak', photo, overlay, ...levels.oak }], 'oak')

export const pack: PackDefinition = {
  // ...
  Backdrop: Tabletop,
  foreground: INK,
  DialogSurface: FramedPaper,
  buttons: { Button: TileButton, IconButton: KnobButton },
  Provider: TableRoot,
  SettingsSections: WoodSettings,
  reducers: { wood: woodReducer }
}`,
    repo: 'React-Native-Wood'
  }
]

export const PACKAGES: readonly PackageEntry[] = [...INSTALLED, ...OPTIONAL]
