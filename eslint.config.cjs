const fs = require('node:fs')
const path = require('node:path')

const expo = require('@infinitetoken/eslint-config/expo')

// The pack's layering (CLAUDE.md, "Pack structure"): code outside the games never imports a game, and
// a game never imports another game, so any game can leave or join the pack on its own. The shell is
// @tastic/shell, a package, so it can't import one either. Only src/pack.ts (the registry) and the
// routes that read it reach the games.
const games = fs
  .readdirSync(path.join(path.dirname(require.resolve('./package.json')), 'src/games'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

const noGameImports = (allowed) => ({
  'no-restricted-imports': [
    'error',
    {
      patterns: [
        {
          group: ['@/games/*', ...(allowed ? [`!@/games/${allowed}`, `!@/games/${allowed}/**`] : [])],
          message: allowed ? 'A game never imports another game. Move code two games share into src/shared.' : 'Shared code never imports a game. A game hands the shell what it needs through its GameDefinition (src/pack.ts).'
        }
      ]
    }
  ]
})

// Code the games may build on but never reach into: src/shared (code two or more games use), the pack's
// hero, its constants and the package demos.
const sharedFolders = ['src/shared/**', 'src/hero/**', 'src/constants/**', 'src/demos/**']

module.exports = [...expo, { files: sharedFolders, rules: noGameImports(null) }, ...games.map((id) => ({ files: [`src/games/${id}/**`], rules: noGameImports(id) }))]
