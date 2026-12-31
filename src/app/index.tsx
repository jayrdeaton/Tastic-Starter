import { homeMetadata, PageTitle } from '@tastic/shell'
import type { GenerateMetadataFunction } from 'expo-router/server'

import { PackageList } from '@/demos/PackageList'
import { pack } from '@/pack'

// The web page's title, description and link preview (pack.ts's seo)
export const generateMetadata: GenerateMetadataFunction = () => homeMetadata(pack)

// The starter's Home lists the packages. A game's is @tastic/shell's HomeScreen, with the pack's title and games: put <HomeScreen /> in
// place of <PackageList />.
export default function Home() {
  return (
    <>
      <PageTitle />
      <PackageList />
    </>
  )
}
