import { PageTitle, screenMetadata } from '@tastic/shell'

import { GridDemo } from '@/demos/GridDemo'
import { pack } from '@/pack'

export const generateMetadata = () => screenMetadata(pack, 'Grid', '/demos/grid')

export default function GridRoute() {
  return (
    <>
      <PageTitle name='Grid' />
      <GridDemo />
    </>
  )
}
