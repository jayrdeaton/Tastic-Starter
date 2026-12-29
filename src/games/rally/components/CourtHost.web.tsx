import { lazySkia } from '@tastic/hud/skia'

import type { CourtProps } from './Court'

/** The court once Skia's web build (public/canvaskit.wasm) has loaded. Nothing else on the web may import Skia directly. */
export const CourtHost = lazySkia<CourtProps>(() => import('./Court'))
