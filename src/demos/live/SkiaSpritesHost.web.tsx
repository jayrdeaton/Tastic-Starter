import { lazySkia } from '@tastic/hud/skia'

import type { SkiaSpritesProps } from './SkiaSprites'

/** The sprites once Skia's web build has loaded */
export const SkiaSpritesHost = lazySkia<SkiaSpritesProps>(() => import('./SkiaSprites'))
