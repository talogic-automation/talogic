import { act, renderHook } from '@testing-library/react'
import type { ComboboxOption } from './combobox-option.contract'
import { useOptionSearch } from './option-search.hook'

const ana: ComboboxOption = { value: 'ana@pargic.com', label: 'Ana Souza' }

describe('useOptionSearch', () => {
  beforeEach(() => { jest.useFakeTimers() })
  afterEach(() => { jest.useRealTimers() })

  it('stays idle until the query is long enough', () => {
    const load = jest.fn()
    const { result } = renderHook(() => useOptionSearch(load, 'a', { minQueryLength: 2 }))

    expect(result.current.status).toBe('idle')
    expect(load).not.toHaveBeenCalled()
  })

  it('waits for a pause, then loads once for the last query', async () => {
    const load = jest.fn().mockResolvedValue([ana])
    const { result, rerender } = renderHook(({ query }) => useOptionSearch(load, query), { initialProps: { query: 'a' } })

    rerender({ query: 'an' })
    rerender({ query: 'ana' })
    expect(result.current.status).toBe('loading')

    await act(async () => { await jest.advanceTimersByTimeAsync(250) })

    expect(load).toHaveBeenCalledTimes(1)
    expect(load).toHaveBeenCalledWith('ana', { signal: expect.any(AbortSignal) })
    expect(result.current).toEqual({ options: [ana], status: 'done' })
  })

  it('ignores the answer of an older query', async () => {
    const old = Promise.withResolvers<ComboboxOption[]>()
    const load = jest.fn()
      .mockReturnValueOnce(old.promise)
      .mockResolvedValueOnce([])
    const { result, rerender } = renderHook(({ query }) => useOptionSearch(load, query, { debounceMs: 0 }), { initialProps: { query: 'an' } })

    await act(async () => { await jest.advanceTimersByTimeAsync(0) })
    rerender({ query: 'bo' })
    await act(async () => { await jest.advanceTimersByTimeAsync(0) })
    await act(async () => { old.resolve([ana]) })

    expect(result.current).toEqual({ options: [], status: 'done' })
  })

  it('reports a failed search', async () => {
    const { result } = renderHook(() => useOptionSearch(jest.fn().mockRejectedValue(new Error('offline')), 'ana', { debounceMs: 0 }))

    await act(async () => { await jest.advanceTimersByTimeAsync(0) })

    expect(result.current.status).toBe('error')
  })
})
