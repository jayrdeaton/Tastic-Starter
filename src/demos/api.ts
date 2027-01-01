// What each installed package exports, for the API section of its page: every function, hook, component and constant, in the words of its
// README. packages.test.ts checks this against what's really installed, so an export added or dropped by an update shows up there.

export interface ApiItem {
  /** One name, or a few that go together, with commas between */
  names: string
  text: string
}

export interface ApiGroup {
  title: string
  /** Where they're imported from, when it isn't the package itself */
  entry?: string
  items: readonly ApiItem[]
}

export const API: Readonly<Record<string, readonly ApiGroup[]>> = {
  core: [
    {
      title: 'Loop and Seating',
      items: [
        { names: 'useGameLoop', text: 'Calls you once a frame with dt, which is 1 for one frame at 60 a second and never jumps.' },
        { names: 'useBackgroundPause', text: 'Pauses when the app leaves the front, and stays paused until the player resumes.' },
        { names: 'useOrientationState, getOrientationSnapshot', text: 'Face to face or side by side, from the shape of the window: as a hook, or read once.' },
        { names: 'computeContentBounds', text: 'Caps a width and splits what is left into two equal gutters.' },
        { names: 'rotateInsets', text: 'Moves the safe area onto the edges of a board that is laid out turned.' },
        { names: 'computeClampedDt, NOMINAL_FRAME_MS', text: 'The dt behind useGameLoop, for a loop of your own, and the one frame it is measured in.' }
      ]
    },
    {
      title: 'Math',
      entry: '@tastic/core/math',
      items: [
        { names: 'add, subtract, scale', text: 'Two vectors together, one from another, or one made longer.' },
        { names: 'length, distance, dot, normalize', text: 'How long, how far apart, how alike, and the same direction at length 1.' },
        { names: 'clamp', text: 'Keeps a number between two others.' },
        { names: 'createFixedStepAccumulator', text: 'Runs a simulation at a fixed step from uneven frames, on the JS thread.' },
        { names: 'createFixedStepState, advanceFixedStep, fixedStepAlpha, resetFixedStep', text: 'The same as plain worklets, for a simulation on the UI thread. The alpha is how far to draw between two steps.' }
      ]
    }
  ],
  achievements: [
    {
      title: 'Catalog',
      items: [
        { names: 'tieredFamily', text: 'Bronze, silver and gold from one number and three thresholds, with their progress.' },
        { names: 'progressToward', text: 'That progress on its own: a value over its threshold, from 0 to 1.' },
        { names: 'ACHIEVEMENT_TIERS, ACHIEVEMENT_TIER_COLORS', text: 'The tiers, easiest first, and the color of each.' },
        { names: 'getAchievementCatalogRows, defaultFormatUnlockedLabel', text: "A row for each achievement, ready for hud's list, and its label for when it was unlocked." }
      ]
    },
    {
      title: 'Records',
      items: [
        { names: 'resultFor', text: "Turns a round's winner into one player's win, loss or draw." },
        { names: 'applyResult, DEFAULT_OUTCOME_RECORD', text: 'Adds a result to games played, won, lost and drawn, starting from none.' },
        { names: 'applyResultToBucket', text: 'The same for a record kept per something, such as per color or per difficulty.' },
        { names: 'getWinRate, getMostPlayedKey, getBestWinRateKey', text: 'How often a record is won, and which one is played most or won most.' },
        { names: 'getMaxWinsInAnyBucket, countBucketsWithAWin, DEFAULT_MIN_SAMPLE', text: 'The most wins in any one of them, how many have a win at all, and the 3 games one needs before it can be the best.' },
        { names: 'applyWinStreak, DEFAULT_WIN_STREAK', text: 'Wins in a row, now and at best. A draw ends the streak.' },
        { names: 'applyDayPlayed, DEFAULT_DAY_STREAK', text: "Days in a row, by the player's own calendar." },
        { names: 'localDateString, previousDateString', text: 'The dates it counts by, for stats of your own kept by day.' }
      ]
    },
    {
      title: 'Unlocks',
      items: [
        { names: 'evaluateUnlockedIds, newlyUnlocked', text: 'What some stats unlock, and what of it is new since last time.' },
        { names: 'isAchievementUnlocked, achievementUnlockedAt', text: 'Whether one is unlocked, and when, for a profile or for the device.' },
        { names: 'mapUnlocksBySeat, broadcastDeviceUnlocks', text: "New unlocks by seat instead of by profile, and the device's own handed to each seat." },
        { names: 'unlockedKey, parseUnlockedKey', text: 'The key an unlock is saved under, and what a key means.' },
        { names: 'removeProfileUnlocks', text: "Everything saved, without one profile's." }
      ]
    },
    {
      title: 'Store',
      items: [
        { names: 'createAchievementsSlice, useAchievements', text: 'Your stats and unlocks as a Redux slice, and the hook that records a game and says what it unlocked.' },
        { names: 'createAchievementBindings', text: 'The functions above, tied to your own catalog.' },
        { names: 'isValidUnlockedAchievements, DEFAULT_UNLOCKED_ACHIEVEMENTS', text: 'The check saved unlocks go through when they load, and what they start from.' }
      ]
    },
    {
      title: 'Game Center',
      entry: '@tastic/achievements/game-center',
      items: [
        { names: 'useGameCenterAchievements', text: "Signs in to Game Center and reports one profile's unlocks." },
        { names: 'hasGameCenter, showGameCenterAchievements', text: "Whether it's here at all, and Apple's own achievements screen, for a button of yours." },
        { names: 'getGameCenterIds', text: 'The ids that would be reported.' }
      ]
    }
  ],
  'edge-guard': [
    {
      title: 'All of It',
      items: [
        { names: 'useEdgeGestureGuard', text: 'iOS: holds the first swipe from the top or bottom edge while it is on.' },
        { names: 'edgeGuardScreenOptions', text: 'Android: options for the play screen that hide the system bars while it is on.' },
        { names: 'EDGE_GUARD_USER_DEFAULTS_KEY', text: 'Where the setting is kept for the native code, for a native module of your own.' }
      ]
    }
  ],
  grid: [
    {
      title: 'Cells',
      items: [
        { names: 'computeGridSize', text: 'How many whole cells fit in an area.' },
        { names: 'pixelToCell, cellToPixel', text: 'The cell under a point, and the corner of a cell.' },
        { names: 'cellKey', text: "A cell as text, such as '3,4', for a Set or a Map." },
        { names: 'isInBounds, wrapCell', text: 'Whether a cell is on the board, or the cell it comes back on at the other side.' },
        { names: 'stepCell, isAdjacent', text: 'The next cell over, and whether two are side by side.' }
      ]
    },
    {
      title: 'Ways Around',
      items: [
        { names: 'countReachableCells', text: 'How many cells can be reached from one, around the walls.' },
        { names: 'distanceToNearestTarget', text: 'Steps to the nearest of some cells, or null when none can be reached.' },
        { names: 'ALL_DIRECTIONS', text: 'Up, down, left and right, always in that order.' },
        { names: 'flipDirection, isOppositeDirection', text: "@tastic/input's, handed on so a board game needs only this package." }
      ]
    }
  ],
  hud: [
    {
      title: 'Menus and Pickers',
      items: [
        { names: 'usePopoverHost', text: 'Which one menu is open. Give each player a host, and one never closes the other.' },
        { names: 'SectionedDropdown', text: 'A dial with a menu of choices: pick one, pick some, or both.' },
        { names: 'ControlSchemePicker', text: "A seat's controls, without the ones another seat has." },
        { names: 'LabeledDropdown', text: 'A word with a list under it, for who or what you play.' },
        { names: 'InlineColorPicker', text: "A grid of colors that opens where it's pressed." },
        { names: 'PressAwayOverlay', text: 'Closes an open menu on a press anywhere else.' }
      ]
    },
    {
      title: 'Setup',
      entry: '@tastic/hud/lobby',
      items: [
        { names: 'OptionGroup, useOptionsCompact', text: "A game's options as dials, or as rows with their choices when there's room. The hook says which." },
        { names: 'OptionActions', text: 'Randomize and Reset, over the options.' },
        { names: 'ReadyButton', text: 'An outline until ready, then filled with the color of the seat.' },
        { names: 'SharedActionBand', text: 'Back, Randomize, Reset and Settings in the band between two players who face each other.' }
      ]
    },
    {
      title: 'On the Screen',
      entry: '@tastic/hud/chrome',
      items: [
        { names: 'CornerActionButtons', text: 'Back and Settings in the top corners.' },
        { names: 'useQuitConfirmation', text: 'Asks before leaving a match that has started. Imported from @tastic/hud.' },
        { names: 'BaseSettingsDialog', text: "@rific/dialogs' Settings, with the rows only a game has." },
        { names: 'StaggeredWord, getStaggeredWordDuration', text: 'A title that comes in letter by letter, and how long it takes.' }
      ]
    },
    {
      title: 'Stats and Achievements',
      entry: '@tastic/hud/chrome',
      items: [
        { names: 'StatSection, StatRow', text: 'A titled block, and a line in it.' },
        { names: 'ActivityStatSection', text: 'Days in a row and days played.' },
        { names: 'AchievementRow, AchievementCatalogSection, LOCKED_BADGE_COLOR', text: 'One achievement, the whole list, and the gray of a locked one.' },
        { names: 'WellBackground, useWellColors, useFrostedWells, WELL_SHADOW', text: 'The card behind them, for cards of your own to match.' }
      ]
    },
    {
      title: 'How to Play',
      entry: '@tastic/hud/guide',
      items: [
        { names: 'GuideProvider, useGuide, useAutoShowGuide', text: 'Shows the cards the first time, and again when asked.' },
        { names: 'HowToPlayDialog, getGuideCardSize', text: 'The cards on their own, and their size in a window.' },
        { names: 'SwipeHint, DirectionKeysHint', text: 'Pictures of a swipe, and of the keys that do the same.' },
        { names: 'SeatDiagram, SeatDevicesHint', text: 'Pictures of who sits where, and who has the keyboard or the mouse.' },
        { names: 'createGuideSlice, createReturningPlayerMigrate', text: 'Remembers who has seen it, and spares players from before there was one.' }
      ]
    },
    {
      title: 'A Look of Your Own',
      items: [
        { names: 'MenuSurfaceProvider, MenuSurfaceFrame, useMenuLook', text: "Menus drawn on your game's own surface." },
        { names: 'DialFaceProvider, DialFaceLayer, useDialFace', text: "Dials drawn with your game's own face." },
        { names: 'TriggerGaugeHost', text: 'The ring around a dial, lit at the choice.' },
        { names: 'DIAL_SIZE, DIAL_ICON_SIZE, DIAL_LABEL_GAP, DIAL_ARC_GAP, DIAL_DASH_GAP, DIAL_LIT_WIDTH, DIAL_UNLIT_WIDTH, DIAL_UNLIT_OPACITY', text: "A dial's measurements, to match one." },
        { names: 'MONO_FONT, LIST_MAX_WIDTH', text: "The font of a menu's rows, and the widest a list of options gets." }
      ]
    },
    {
      title: 'Building a Menu',
      items: [
        { names: 'PopoverBody', text: 'The box and its caret, which every menu here is made of.' },
        { names: 'useAutoAlign, useZoneClampedAlign', text: "Which way to open so it stays on the screen, or in a player's own part of it." },
        { names: 'PopoverBoundsProvider, usePopoverBounds', text: 'The view menus have to stay inside, such as a page that scrolls.' },
        { names: 'getInlineColorPickerContentSize, getLabeledDropdownContentHeight, LABELED_DROPDOWN_POPOVER_WIDTH', text: 'How big a menu will be, before it opens.' }
      ]
    }
  ],
  input: [
    {
      title: 'Swipes and Drags',
      items: [
        { names: 'resolveSwipeDirection', text: 'A drag as up, down, left or right, or null when it is too short.' },
        { names: 'computeAimVector', text: 'Pull back or push to aim: farther is stronger.' },
        { names: 'computeThrowVelocity', text: 'Let go to throw: faster is stronger.' },
        { names: 'isTap', text: 'A tap, told apart from the start of a drag.' }
      ]
    },
    {
      title: 'Keys',
      items: [
        { names: 'KEY_SCHEMES, resolveSchemeDirection', text: 'WASD, the arrows, IJKL and the number pad, and the direction a key press means in one of them.' },
        { names: 'resolveKeyDirection', text: 'The same for a set of keys of your own.' },
        { names: 'assignSeatScheme', text: 'Gives a seat some keys, and swaps with whoever had them.' },
        { names: 'resolveHeldKeyTilt, rampHeldKeyTilt, HELD_KEY_RAMP_MS', text: 'Held keys in place of tilt, easing in and out.' }
      ]
    },
    {
      title: 'A Keyboard on Any Device',
      entry: '@tastic/input/keys',
      items: [
        { names: 'useKeyEvents', text: 'Key presses on the web, and from a keyboard on an iPad or a Mac.' },
        { names: 'hasKeyEvents', text: 'Whether keys can arrive here at all.' },
        { names: 'resolveHidKey', text: "The key behind a keyboard's own code. The hook uses it." }
      ]
    },
    {
      title: 'Turns',
      items: [
        { names: 'flipDirection, isOppositeDirection', text: 'The other way, and whether two are opposite.' },
        { names: 'isEffectiveTurn', text: 'Whether a move would change anything.' },
        { names: 'applyControlInversion', text: 'Turns every move around, for an upside down pickup.' }
      ]
    },
    {
      title: 'Tilt',
      entry: '@tastic/input/tilt',
      items: [
        { names: 'useTilt', text: "Tilt as a direction and a strength, measured from how it's held. Needs expo-sensors." },
        { names: 'createWebDeviceMotion', text: "The browser's motion sensor, in place of expo-sensors." },
        { names: 'DEFAULT_TILT_DEAD_ZONE, DEFAULT_TILT_SMOOTHING_MS', text: 'How much tilt counts as none, and how much it is smoothed.' }
      ]
    },
    {
      title: 'The Math of Tilt',
      items: [
        { names: 'computeTiltAngles, averageTiltAngles, computeTiltVector', text: 'A reading as angles, a few of them as the resting place, and the lean away from it.' },
        { names: 'applyExponentialSmoothing, applyRadialDeadZone', text: 'Takes out the shake, and the smallest leans. Good for a joystick too.' },
        { names: 'remapTiltToScreenAxes, INTERFACE_ORIENTATION', text: 'Turns the lean to match a turned screen.' },
        { names: 'resolveTiltPlatform, TILT_AXIS_SIGNS', text: 'Which way each platform counts.' }
      ]
    },
    {
      title: 'Turned Screens',
      entry: '@tastic/input/interface-orientation',
      items: [
        { names: 'trackInterfaceOrientation', text: 'Follows which way up the screen is. Needs expo-screen-orientation.' },
        { names: 'tiltToScreenAxes, edgeDip', text: 'The same mapping from two angles, and how far the right edge dips.' }
      ]
    }
  ],
  physics: [
    {
      title: 'Hits',
      items: [
        { names: 'circleVsRect, circleVsCircle', text: 'Whether a circle overlaps something solid, how deep, and which way is out.' },
        { names: 'reflectOffNormal', text: 'A bounce off a surface that faces any way.' },
        { names: 'resolveCircleCollision', text: 'Two circles that knock each other away, with momentum kept.' }
      ]
    },
    {
      title: 'Walls',
      items: [
        { names: 'reflectCircleInRoundedRect', text: 'Keeps a circle inside a board with rounded corners, bouncing off its edges.' },
        { names: 'reflectAxis', text: 'One wall at a time, across or up and down.' },
        { names: 'boardCornerQuadrant, circleVsRoundedCorner', text: 'The rounded corners alone, for a board that checks its own flat walls.' }
      ]
    },
    {
      title: 'Forces',
      items: [
        { names: 'applyFriction, clampSpeed', text: 'Slows things down the same at any frame rate, and stops them going too fast.' },
        { names: 'applyGravityWells', text: 'Wells that pull or push, strongest at the middle and nothing at the rim.' },
        { names: 'applyGravityPull', text: 'One center that pulls harder the farther away you are.' },
        { names: 'applySpringForce', text: 'A spring back to a point, as bouncy or as calm as you like.' }
      ]
    }
  ],
  profile: [
    {
      title: 'Pickers',
      items: [
        { names: 'ProfileChip', text: 'A player at a glance: their color, with their tag on it.' },
        { names: 'ProfilePicker', text: "A seat's button and its menu of players, favorites first." },
        { names: 'OptionPicker', text: 'The same button for a seat with no profile, such as the CPU and its level.' },
        { names: 'SegmentedPicker', text: 'The same button for a few small choices made together.' },
        { names: 'getProfilePickerContentSize, getOptionPickerContentSize, getSegmentedPickerContentSize, PICKER_MENU_MIN_WIDTH', text: 'How big each menu will be, before it opens, and the narrowest one gets.' }
      ]
    },
    {
      title: 'Screens',
      items: [
        { names: 'ProfilesScreen, ProfilesManager', text: 'Everyone, as a whole screen or as a list for one of yours.' },
        { names: 'EditProfileScreen, NEW_PROFILE_ID', text: "One player's name, tag and color. The id 'new' makes one." },
        { names: 'EditProfileSection, EditProfileRow, useEditProfileColors', text: "Your game's own rows on that screen, and the colors to draw them in." },
        { names: 'ProfileColorProvider, useProfileColorPreview, useProfileDisplayColor, useProfileSwatchRenderer', text: 'Shows colors as your game will really draw them, such as stained wood.' }
      ]
    },
    {
      title: 'Players',
      items: [
        { names: 'createProfileRecord, profilesActions, profilesReducer', text: 'Makes a player, and keeps the list in Redux.' },
        { names: 'groupProfiles, getOwner', text: 'Favorites, then everyone else, by name. And whose device it is.' },
        { names: 'isValidProfile, isValidTag, MAX_PROFILE_NAME_LENGTH, MAX_TAG_LENGTH', text: 'The checks a saved player goes through: 20 letters in a name, 3 or an emoji in a tag.' }
      ]
    },
    {
      title: 'Seats',
      items: [
        { names: 'createProfileSelectionSlice', text: 'Who is in each seat.' },
        { names: 'createSeatColorsSlice, profileSeatColor', text: "Each seat's color, and the one a player picked for this game." },
        { names: 'avoidSeatColorClash', text: 'Moves a seat off a color that another seat already has.' },
        { names: 'createProfileExtensionSlice', text: "Anything of your game's own for each player, such as their controls." }
      ]
    },
    {
      title: 'Shared Between Games',
      items: [
        { names: 'useSharedProfilesSync', text: 'Keeps this list the same as the one your other games have on the device.' },
        { names: 'resolveInitialProfiles, isSharedProfileStoreAvailable', text: 'Which list to start from, and whether there is a shared one at all.' },
        { names: 'readSharedProfiles, saveSharedProfiles, subscribeSharedProfiles', text: 'The shared list, read, saved and followed.' },
        { names: 'recordDeletedProfile, readDeletedProfiles', text: 'Who was deleted, so every game can forget them.' }
      ]
    },
    {
      title: 'Online',
      entry: '@tastic/profile/online',
      items: [
        { names: 'createOnlinePlayers, useOnlinePlayers, useOnlinePlayersSync', text: 'A player on your server for each profile, renamed and deleted along with it.' },
        { names: 'ProfileOnlineSection, OnlineError', text: 'The Online part of Edit Profile, and what a failed request throws.' },
        { names: 'secureStoreStorage, localStorageStorage, memoryStorage', text: 'Where the sign-ins are kept: the Keychain, the browser, or only until the app closes.' }
      ]
    }
  ],
  shell: [
    {
      title: 'The App',
      items: [
        { names: 'RootLayout', text: 'The root of the app: the store, the theme, the toasts and the screens.' },
        { names: 'createPackStore, createShellReducers', text: "One saved store, from the pack and its games. The second is the shell's part of it." },
        { names: 'usePack, usePackGame, PackProvider', text: 'The pack, one of its games, and the provider a test puts around a screen.' },
        { names: 'homeMetadata, gameMetadata, screenMetadata', text: 'Titles, descriptions and link previews for the web build.' },
        { names: 'PageTitle, GamePageTitle', text: "The browser tab's title, for a screen and for a game." }
      ]
    },
    {
      title: 'Screens',
      items: [
        { names: 'HomeScreen', text: "The pack's title, player 1's button and a row or a tile for each game." },
        { names: 'LoadoutRoute, PlayRoute', text: "A game's setup, and the game." },
        { names: 'ProfilesRoute, EditProfileRoute, ProfilesProvider', text: 'Everyone, one player, and what both read.' },
        { names: 'StatsScreen, Staged', text: 'Stats and achievements, and the way it draws a long page a few parts at a time.' },
        { names: 'SettingsDialog', text: 'Settings, as a page.' },
        { names: 'NotFoundScreen', text: 'For an address that is not a page: it says so, with a way Home.' },
        { names: 'safeBack', text: "@rific/core's: back, or Home when there is nothing to go back to." }
      ]
    },
    {
      title: 'Playing',
      items: [
        { names: 'useActiveRound', text: 'The mode and the settings this round was set up with.' },
        { names: 'MatchChips, MATCH_CHIPS_FADE_MS', text: 'Back and Settings over a match, which fade out while it is being played.' },
        { names: 'useBackBlock', text: "Stops Android's and the browser's back in the middle of a match, so you can ask first." },
        { names: 'liveplayActions, liveplayReducer', text: 'Whether a game is being played, and the round. Never saved.' }
      ]
    },
    {
      title: 'Seats and Colors',
      items: [
        { names: 'useProfiles, useProfileId', text: 'Everyone and who is in each seat, or just the player in the first.' },
        { names: 'useSeatColors, createSeatTheme, colorDistance', text: "Both seats' colors, a theme from one player's alone, and how alike two colors look." },
        { names: 'useOpponent, useSeating, useAtComputer', text: 'Who plays the other side, what that comes to in one game, and whether this is a computer.' },
        { names: 'seatTwoFor, seatTwoChoices, roundModeFor, humanSeatsFor', text: 'The choices a game has for seat 2, the mode one makes, and which seats are people.' },
        { names: 'useParty, useRoomForParty, partySeatsFor, usePartySeatColors, PARTY_MIN_WINDOW', text: 'Three or more at one screen: how many, whether they fit, and their seats and colors.' },
        { names: 'useTable, tableActions, MOST_TABLE_SEATS', text: 'The people around a game that is passed along, up to 8.' }
      ]
    },
    {
      title: "A Game's Own Data",
      items: [
        { names: 'createPlayerSettings, seatPlayerKey', text: "A game's options and controls, kept for each player, and whose a seat's are." },
        { names: 'createGameStats, useRecordGame', text: 'Its stats and achievements, and recording a finished game.' },
        { names: 'onProfileRemoved, forgetProfileAchievements', text: 'Forgets a player who was deleted.' },
        { names: 'useAppSettings', text: 'Settings for the whole pack.' },
        { names: 'imageGameIcon', text: 'An icon for Home from a light and a dark picture.' },
        { names: 'PREVIEW_ASPECT', text: "The shape of a game's preview on Home." }
      ]
    },
    {
      title: 'How to Play',
      items: [
        { names: 'useGameGuide, useGuideReplay', text: 'Shows the cards the first time, or again from Settings.' },
        { names: 'useGuideCovering', text: 'True while the cards are over the board, so the game can wait.' },
        { names: 'createGameGuideSlice, GuideHost', text: 'Which version a player has seen, and what a test puts around a screen that shows them.' }
      ]
    },
    {
      title: 'Toasts and Unlocks',
      items: [
        { names: 'useUnlockToasts, AchievementUnlockList', text: 'New achievements as toasts, or as rows on your result card.' },
        { names: 'SEAT_TOAST_STACKS', text: "Names for each seat's own toasts, turned to face them." },
        { names: 'useToastHeader, useToastHeaderBottom, HEADER_BOTTOM', text: 'Keeps toasts below the top of your screen.' },
        { names: 'toastStackFrame, TOAST_GAP, TOAST_MAX_WIDTH, TOAST_SIDE_MARGIN', text: 'Where they go, for a toaster of your own.' },
        { names: 'useGameCenter', text: 'Reports unlocks to Game Center, for stats kept outside createGameStats.' }
      ]
    },
    {
      title: 'Opening',
      items: [{ names: 'HomeIntroProvider, HomeIntroPicture, useHomeIntro', text: "Home opening from the splash screen's own picture." }]
    },
    {
      title: "The Store's Own Parts",
      items: [
        { names: 'appSettingsActions, appSettingsReducer, DEFAULT_APP_SETTINGS', text: "The pack's settings. useAppSettings is the way to use them." },
        { names: 'opponentActions, opponentReducer, DEFAULT_OPPONENT', text: 'Seat 2. Use useOpponent.' },
        { names: 'partyActions, partyReducer, DEFAULT_PARTY, DEFAULT_PARTY_SEAT_COLORS', text: 'Three or more. Use useParty.' },
        { names: 'profileSelectionActions, profileSelectionReducer, defaultProfileSelectionState, GUEST_PLAYER_ID', text: 'Who is in each seat, or a guest. Use useProfiles.' },
        { names: 'seatColorsActions, createSeatColorsReducer, defaultSeatColorsState', text: "The seats' colors. Use useSeatColors." }
      ]
    }
  ],
  'split-screen': [
    {
      title: 'All of It',
      items: [
        { names: 'DualZoneLayout, useDualZoneLayout', text: 'Two players, facing each other or side by side, with a fade between the two.' },
        { names: 'FourZoneLayout', text: 'A quarter each for three or four, the far pair turned around or not.' },
        { names: 'useZoneBounds', text: "Where a player's own part ends, for a menu that has to stay inside it." },
        { names: 'needsSharedNeutralZone', text: "Whether Back and Settings belong between the players, since a corner would be in someone's part." },
        { names: 'SIDE_BY_SIDE_GAP', text: 'How far apart two sit side by side, unless you say.' }
      ]
    }
  ],
  sprites: [
    {
      title: 'Fireworks',
      entry: '@tastic/sprites/fireworks',
      items: [
        { names: 'Fireworks', text: 'Bursts all over the screen, for a win. SVG, so it needs no Skia.' },
        { names: 'BURST_LIFETIME_MS, MIN_BURST_INTERVAL_MS, MAX_BURST_INTERVAL_MS', text: 'How long a burst lasts, and the wait before the next.' }
      ]
    },
    {
      title: 'Shapes',
      entry: '@tastic/sprites/shapes',
      items: [
        { names: 'MysteryPickup', text: 'Something to collect, which grows in and then pulses.' },
        { names: 'CelebrationRings', text: 'Rings going out from whoever scored.' },
        { names: 'Disc, GoalPost, ObstacleRect', text: 'A puck or a ball, a post, and a block in the way.' }
      ]
    },
    {
      title: 'Portals',
      entry: '@tastic/sprites/portal',
      items: [
        { names: 'Portal, PORTAL_VARIANTS', text: 'A portal as a vortex, a rift or a warp gate.' },
        { names: 'usePortalProgress, DEFAULT_PORTAL_PERIOD_MS', text: 'The clock they turn by, 4 seconds a turn unless you say.' },
        { names: 'portalSpin, portalPulse, portalStroke, orbitPoint, dashArcs, vortexArmPoints, PORTAL_TAU', text: 'The math they are drawn with, for one of your own.' }
      ]
    },
    {
      title: 'Gravity',
      entry: '@tastic/sprites/gravity',
      items: [
        { names: 'GravityWell', text: 'A hole with dots falling in, or streaming out.' },
        { names: 'gravityParticlePhase, gravityParticleAngleRad, gravityParticleRadius, gravityParticleDotRadius, gravityParticleOpacity, gravityParticleSizeScale, GOLDEN_ANGLE_RAD, GRAVITY_PARTICLE_FADE_FRACTION', text: 'Where each dot is and how it looks, for one of your own.' }
      ]
    }
  ]
}
