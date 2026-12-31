import { PageTitle, screenMetadata } from '@tastic/shell'
import { Redirect, useLocalSearchParams } from 'expo-router'
import type { GenerateMetadataFunction } from 'expo-router/server'

import { PackagePage } from '@/demos/PackagePage'
import { PACKAGES } from '@/demos/packages'
import { pack } from '@/pack'

// The web build is a static export, so every package's page is listed here
export function generateStaticParams(): { name: string }[] {
  return PACKAGES.map(({ name }) => ({ name }))
}

export const generateMetadata: GenerateMetadataFunction = (_request, { name }) => screenMetadata(pack, `@tastic/${name}`, `/packages/${name}`)

export default function PackageRoute() {
  const { name } = useLocalSearchParams<{ name: string }>()
  const entry = PACKAGES.find((each) => each.name === name)
  if (!entry) return <Redirect href='/' />
  return (
    <>
      <PageTitle name={`@tastic/${entry.name}`} />
      <PackagePage key={entry.name} entry={entry} />
    </>
  )
}
