import { existsSync, readFileSync } from 'fs'
import { join } from 'path'

import { API } from '@/demos/api'
import { LIVE } from '@/demos/live'
import { INSTALLED, OPTIONAL, PACKAGES } from '@/demos/packages'

import { dependencies } from '../../package.json'

// The names a package's built files export, which are the values alone: types are gone from them
function exportsOf(name: string): string[] {
  const folder = join('node_modules/@tastic', name)
  const { exports: entries } = JSON.parse(readFileSync(join(folder, 'package.json'), 'utf8'))
  const files = Object.values<{ import?: string | { default: string }; default?: string }>(entries).flatMap((entry) => {
    const file = typeof entry.import === 'object' ? entry.import.default : (entry.import ?? entry.default)
    return file?.endsWith('.mjs') || file?.endsWith('.js') ? [join(folder, file)] : []
  })
  const names = files
    .filter((file) => existsSync(file))
    .flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/export\s*\{([^}]*)\}/g)].flatMap(([, list]) =>
        list.split(',').map(
          (item) =>
            item
              .trim()
              .split(/\s+as\s+/)
              .pop() ?? ''
        )
      )
    )
  return [...new Set(names.filter(Boolean))].sort()
}

// Home's list against what's really installed, so a package added or dropped shows up here
describe('the package pages', () => {
  it('list every installed @tastic package, and no other, as included', () => {
    const installed = Object.keys(dependencies).filter((name) => name.startsWith('@tastic/'))
    expect(INSTALLED.map(({ name }) => `@tastic/${name}`).sort()).toEqual(installed.sort())
  })

  it('have a live example for each included package', () => {
    expect(Object.keys(LIVE).sort()).toEqual(INSTALLED.map(({ name }) => name).sort())
  })

  it('say how to install each optional one', () => {
    for (const { name, install } of OPTIONAL) expect(install).toContain(`@tastic/${name}`)
  })

  it('show code that uses the package', () => {
    for (const { name, usage } of PACKAGES) expect(usage).toContain(`@tastic/${name}`)
  })

  it.each(INSTALLED.map(({ name }) => name))('list everything %s exports, once', (name) => {
    const listed = API[name].flatMap(({ items }) => items.flatMap(({ names }) => names.split(', ')))
    const exported = exportsOf(name)
    expect(exported).not.toEqual([])
    expect(listed.sort()).toEqual(exported)
  })
})
