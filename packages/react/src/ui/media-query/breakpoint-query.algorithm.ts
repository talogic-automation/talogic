/** The Tailwind breakpoints, with the default Tailwind v4 widths. The token sheet does not change them. */
export const BREAKPOINTS = {
  'sm':  '40rem',
  'md':  '48rem',
  'lg':  '64rem',
  'xl':  '80rem',
  '2xl': '96rem',
} as const

/** A Tailwind breakpoint name. */
export type Breakpoint = keyof typeof BREAKPOINTS

/**
 * Builds the media query of a breakpoint. It matches the Tailwind variant of the same name, such as `md:`.
 *
 * @param breakpoint - The breakpoint name.
 * @returns The media query, such as `(min-width: 48rem)`.
 */
export function breakpointQuery (breakpoint: Breakpoint): string {
  return `(min-width: ${BREAKPOINTS[breakpoint]})`
}
