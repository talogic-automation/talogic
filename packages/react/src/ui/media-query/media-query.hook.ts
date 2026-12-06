import { useCallback, useSyncExternalStore } from 'react'
import { type Breakpoint, breakpointQuery } from './breakpoint-query.algorithm'

/**
 * Tells whether a CSS media query matches, and renders again when that changes. Prefer CSS (Tailwind variants) to
 * change the look; use this hook only when the markup or the behaviour must change, such as a sheet on a phone and a
 * popover on a desktop.
 *
 * @param query - The media query, such as `(prefers-reduced-motion: reduce)`.
 * @param serverValue - The value on the server and in the first hydration render. Default `false`.
 * @returns Whether the query matches.
 */
export function useMediaQuery (query: string, serverValue = false): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    const list = globalThis.matchMedia(query)
    list.addEventListener('change', onChange)

    return () => { list.removeEventListener('change', onChange) }
  }, [query])

  return useSyncExternalStore(subscribe, () => globalThis.matchMedia(query).matches, () => serverValue)
}

/**
 * Tells whether the screen is at least as wide as a Tailwind breakpoint, the same test as the `md:` variant.
 *
 * @param breakpoint - The breakpoint name: `sm`, `md`, `lg`, `xl` or `2xl`.
 * @param serverValue - The value on the server and in the first hydration render. Default `false`.
 * @returns Whether the breakpoint is active.
 */
export function useBreakpoint (breakpoint: Breakpoint, serverValue = false): boolean {
  return useMediaQuery(breakpointQuery(breakpoint), serverValue)
}
