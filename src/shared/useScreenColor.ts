import { useAutoPaperTheme } from '@rific/auto-paper'

/** What the shell draws its own screens on (Home, Profiles, Stats), not the theme's gray background */
export const useScreenColor = (): string => (useAutoPaperTheme().dark ? '#000000' : '#FFFFFF')
