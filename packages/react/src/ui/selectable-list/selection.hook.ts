import { useCallback, useMemo, useRef, useState } from 'react'

/** Options of {@link Selection.toggle}. */
export interface ToggleOptions {
  /** Applies the new state to every item from the last toggled item to this one, as a shift-click does. */
  range?: boolean
}

/** The selection state and commands that {@link useSelection} returns. */
export interface Selection {
  /** The ids of the list, in display order. */
  ids:        readonly string[]
  /** The selected ids that are in the list now. */
  selected:   ReadonlySet<string>
  /** The number of selected ids in the list. */
  count:      number
  /** `true` when all items are selected, `false` when none is, and `indeterminate` for some. */
  allState:   boolean | 'indeterminate'
  /** Tells if one item is selected. */
  isSelected: (id: string) => boolean
  /** Selects or clears one item. With `range`, it sets each item from the last toggled item to the same state. */
  toggle:     (id: string, options?: ToggleOptions) => void
  /** Adds items to the selection. */
  add:        (ids: Iterable<string>) => void
  /** Replaces the selection with these items, for a filter such as "dismissed". */
  set:        (ids: Iterable<string>) => void
  /** Selects every item of the list. */
  selectAll:  () => void
  /** Clears the selection. */
  clear:      () => void
}

/** Options of {@link useSelection}. */
export interface UseSelectionOptions {
  /** The ids that are selected at first. */
  defaultSelected?: Iterable<string>
}

/**
 * Keeps a multi-selection of list items by id, with Gmail-style toggle, shift-click range, all and none.
 *
 * The selection is stored by id, so it stays correct when the list sorts, filters or reloads. An id that leaves the
 * list does not count and is not in `selected`. When it comes back, it is selected again.
 *
 * @param ids - The ids of the list, in display order.
 * @param options - The first selection.
 * @returns The selection state and its commands.
 */
export function useSelection (ids: readonly string[], options: UseSelectionOptions = {}): Selection {
  const [stored, setStored] = useState<ReadonlySet<string>>(() => new Set(options.defaultSelected))
  const anchor = useRef<string | undefined>(undefined)

  const selected = useMemo(() => new Set(ids.filter((id) => stored.has(id))), [ids, stored])
  const count = selected.size
  const allState = count === 0 ? false : (count === ids.length ? true : 'indeterminate')

  const isSelected = useCallback((id: string) => selected.has(id), [selected])

  const toggle = useCallback((id: string, { range = false }: ToggleOptions = {}) => {
    const on = !selected.has(id)
    const from = range && anchor.current !== undefined ? ids.indexOf(anchor.current) : -1
    const to = ids.indexOf(id)
    const targets = Math.min(from, to) === -1 ? [id] : ids.slice(Math.min(from, to), Math.max(from, to) + 1)
    anchor.current = id
    setStored((previous) => {
      const next = new Set(previous)
      for (const target of targets) {
        if (on) next.add(target)
        else next.delete(target)
      }

      return next
    })
  }, [ids, selected])

  const add = useCallback((added: Iterable<string>) => {
    setStored((previous) => new Set([...previous, ...added]))
  }, [])

  const set = useCallback((next: Iterable<string>) => {
    anchor.current = undefined
    setStored(new Set(next))
  }, [])

  const selectAll = useCallback(() => set(ids), [ids, set])
  const clear = useCallback(() => set([]), [set])

  return { ids, selected, count, allState, isSelected, toggle, add, set, selectAll, clear }
}
