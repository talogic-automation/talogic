import type { IconTone } from './icon.contract.ts'

/** The colours of the two layers of one tone. */
export interface ToneColours {
  /** The colour of the `p` and `pk` layers. */
  primary:   string
  /** The colour of the `s` and `sk` layers. */
  secondary: string
}

/**
 * The layer colours of each tone. Each colour has CSS variable fallbacks, so an icon works with no stylesheet:
 * `--icon-primary` and `--icon-secondary` override the theme colours `--brand` and `--brand-soft`.
 */
export const ICON_TONES: Readonly<Record<IconTone, ToneColours>> = {
  brand: {
    primary:   'var(--icon-primary, var(--brand, currentColor))',
    secondary: 'var(--icon-secondary, var(--brand-soft, color-mix(in oklab, currentColor 20%, transparent)))',
  },
  current: {
    primary:   'currentColor',
    secondary: 'color-mix(in oklab, currentColor 18%, transparent)',
  },
}
