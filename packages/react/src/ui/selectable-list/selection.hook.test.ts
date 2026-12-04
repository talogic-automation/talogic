import { act, renderHook } from '@testing-library/react'
import { useSelection } from './selection.hook'

const ids = ['a', 'b', 'c', 'd', 'e']

describe('useSelection', () => {
  it('toggles one item and reports the indeterminate state', () => {
    const { result } = renderHook(() => useSelection(ids))
    act(() => result.current.toggle('b'))

    expect([...result.current.selected]).toEqual(['b'])
    expect(result.current.count).toBe(1)
    expect(result.current.allState).toBe('indeterminate')

    act(() => result.current.toggle('b'))
    expect(result.current.allState).toBe(false)
  })

  it('selects a range from the last toggled item with shift', () => {
    const { result } = renderHook(() => useSelection(ids))
    act(() => result.current.toggle('b'))
    act(() => result.current.toggle('d', { range: true }))

    expect([...result.current.selected]).toEqual(['b', 'c', 'd'])
  })

  it('clears a range when the shift-clicked item is selected', () => {
    const { result } = renderHook(() => useSelection(ids, { defaultSelected: ids }))
    act(() => result.current.toggle('a'))
    act(() => result.current.toggle('c', { range: true }))

    expect([...result.current.selected]).toEqual(['d', 'e'])
  })

  it('selects all and none', () => {
    const { result } = renderHook(() => useSelection(ids))
    act(() => result.current.selectAll())
    expect(result.current.allState).toBe(true)

    act(() => result.current.clear())
    expect(result.current.count).toBe(0)
  })

  it('replaces the selection for a filter', () => {
    const { result } = renderHook(() => useSelection(ids, { defaultSelected: ['a'] }))
    act(() => result.current.set(['c', 'e']))

    expect([...result.current.selected]).toEqual(['c', 'e'])
  })

  it('keeps the selection by id when the list reorders or filters', () => {
    const { result, rerender } = renderHook(({ list }) => useSelection(list), { initialProps: { list: ids } })
    act(() => result.current.set(['b', 'd']))

    rerender({ list: ['d', 'c', 'b'] })
    expect([...result.current.selected]).toEqual(['d', 'b'])

    rerender({ list: ['a', 'c'] })
    expect(result.current.count).toBe(0)

    rerender({ list: ids })
    expect([...result.current.selected]).toEqual(['b', 'd'])
  })
})
