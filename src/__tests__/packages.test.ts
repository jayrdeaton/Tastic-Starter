import { LIVE } from '@/demos/live'
import { INSTALLED, OPTIONAL, PACKAGES } from '@/demos/packages'

import { dependencies } from '../../package.json'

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
})
