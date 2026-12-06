import { act, renderHook } from '@testing-library/react'
import { useBreakpoint, useMediaQuery } from './media-query.hook'

/**
 * Installs a matchMedia stub whose result the test controls.
 *
 * @param initial - Whether queries match at first.
 * @returns A function that changes the result and tells the listeners.
 */
function stubMatchMedia (initial: boolean): (matches: boolean) => void {
  type Listener = () => void
  let matches = initial
  const listeners = new Set<Listener>()
  globalThis.matchMedia = ((media: string) => ({
    get matches () { return matches },
    media,
    addEventListener:    (_type: string, listener: Listener) => { listeners.add(listener) },
    removeEventListener: (_type: string, listener: Listener) => { listeners.delete(listener) },
  })) as unknown as typeof globalThis.matchMedia

  return (next) => {
    matches = next
    for (const listener of listeners) listener()
  }
}

describe('useMediaQuery', () => {
  const original = globalThis.matchMedia
  afterEach(() => { globalThis.matchMedia = original })

  it('follows the query as it changes', () => {
    const change = stubMatchMedia(false)
    const { result } = renderHook(() => useMediaQuery('(prefers-reduced-motion: reduce)'))

    expect(result.current).toBe(false)
    act(() => { change(true) })
    expect(result.current).toBe(true)
  })

  it('tests a breakpoint with its min-width query', () => {
    stubMatchMedia(true)
    const spy = jest.spyOn(globalThis, 'matchMedia')
    const { result } = renderHook(() => useBreakpoint('lg'))

    expect(result.current).toBe(true)
    expect(spy).toHaveBeenCalledWith('(min-width: 64rem)')
  })
})
