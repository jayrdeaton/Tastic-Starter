import { PageTitle, screenMetadata } from '@tastic/shell'

import { SpritesDemo } from '@/demos/SpritesDemo'
import { pack } from '@/pack'

export const generateMetadata = () => screenMetadata(pack, 'Sprites', '/demos/sprites')

export default function SpritesRoute() {
  return (
    <>
      <PageTitle name='Sprites' />
      <SpritesDemo />
    </>
  )
}
