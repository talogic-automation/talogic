import { useCallback } from 'react'
import { useLocale } from '../i18n-provider/index.ts'
import { dateFormatter } from './intl-formatter.store.ts'

/**
 * Formats a date, a time or both in the current locale.
 *
 * @param value - The moment, as a `Date` or epoch milliseconds.
 * @param options - `Intl.DateTimeFormatOptions`, such as `dateStyle` and `timeStyle`.
 * @returns The formatted moment.
 */
export type FormatDateFunction = (value: Date | number, options?: Intl.DateTimeFormatOptions) => string

/**
 * Gives a date format function for the current locale.
 *
 * @returns The format function. It changes when the locale changes.
 */
export function useFormatDate (): FormatDateFunction {
  const { locale } = useLocale()

  return useCallback((value, options) => dateFormatter(locale, options).format(value), [locale])
}
