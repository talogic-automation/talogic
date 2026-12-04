import { useCallback } from 'react'
import { useLocale } from '../i18n-provider/index.ts'
import { listFormatter } from './intl-formatter.store.ts'

/**
 * Joins items into a list in the current locale, such as "A, B and C".
 *
 * @param items - The items.
 * @param options - `Intl.ListFormatOptions`: `type` (conjunction, disjunction, unit) and `style`.
 * @returns The formatted list.
 */
export type FormatListFunction = (items: Iterable<string>, options?: Intl.ListFormatOptions) => string

/**
 * Gives a list format function for the current locale.
 *
 * @returns The format function. It changes when the locale changes.
 */
export function useFormatList (): FormatListFunction {
  const { locale } = useLocale()

  return useCallback((items, options) => listFormatter(locale, options).format(items), [locale])
}
