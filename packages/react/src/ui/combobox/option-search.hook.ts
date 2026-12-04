import { useEffect, useRef, useState } from 'react'
import type { ComboboxLoader, ComboboxOption } from './combobox-option.contract'

/** The state of a lazy search. */
export type OptionSearchStatus = 'idle' | 'loading' | 'done' | 'error'

/** What {@link useOptionSearch} returns. */
export interface OptionSearch {
  /** The choices of the last finished search. */
  options: ComboboxOption[]
  /** `idle` before the query is long enough, then `loading`, `done` or `error`. */
  status:  OptionSearchStatus
}

/**
 * Runs a lazy search while the person types: it waits for a pause, cancels the request of an older query, and
 * ignores an answer that comes back after a newer query started.
 *
 * @param load - Loads the choices for a query. It gets an abort signal. With no loader the hook stays idle.
 * @param query - The text in the input.
 * @param options - `debounceMs` (default 250) and `minQueryLength` (default 1).
 * @param options.debounceMs - How long to wait after the last key press.
 * @param options.minQueryLength - The shortest query that starts a search.
 * @returns The choices and the search status.
 */
export function useOptionSearch (load: ComboboxLoader | undefined, query: string, { debounceMs = 250, minQueryLength = 1 } = {}): OptionSearch {
  const [search, setSearch] = useState<OptionSearch>({ options: [], status: 'idle' })
  const loader = useRef(load)

  loader.current = load

  useEffect(() => {
    const text = query.trim()
    if (!loader.current || text.length < minQueryLength) {
      setSearch({ options: [], status: 'idle' })

      return
    }
    const controller = new AbortController()
    setSearch((previous) => ({ ...previous, status: 'loading' }))
    async function run (): Promise<void> {
      try {
        const options = await loader.current?.(text, { signal: controller.signal }) ?? []
        if (!controller.signal.aborted) setSearch({ options, status: 'done' })
      } catch {
        if (!controller.signal.aborted) setSearch({ options: [], status: 'error' })
      }
    }
    const timer = setTimeout(() => { void run() }, debounceMs)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, debounceMs, minQueryLength])

  return search
}
