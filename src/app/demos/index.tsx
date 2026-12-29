import { PageTitle, screenMetadata } from '@tastic/shell'

import { DemosScreen } from '@/demos/DemosScreen'
import { pack } from '@/pack'

export const generateMetadata = () => screenMetadata(pack, 'Package Demos', '/demos')

export default function DemosRoute() {
  return (
    <>
      <PageTitle name='Package Demos' />
      <DemosScreen />
    </>
  )
}
