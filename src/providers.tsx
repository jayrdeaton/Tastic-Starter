import { DialogAccentProvider } from '@rific/dialogs'
import type { ReactNode } from 'react'

import { usePickedColors } from '@/shared/pickedColors'

/** The pack's own context around every screen: each dialog's main button in seat 1's color as picked, not the theme's darker shade of it */
export function PackProviders({ children }: { children: ReactNode }) {
  return <DialogAccentProvider color={usePickedColors().primary}>{children}</DialogAccentProvider>
}
