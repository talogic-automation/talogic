import { useCallback } from 'react'
import { useLocale } from '../i18n-provider/index.ts'
import { relativeTimeFormatter } from './intl-formatter.store.ts'
import { relativeTime } from './relative-time.algorithm.ts'

/** The options of a relative time format. */
export interface FormatRelativeTimeOptions {
  /** The unit to use. Default: the best unit for the distance. */
  unit?:    Intl.RelativeTimeFormatUnitSingular
  /** `auto` writes "yesterday" and "tomorrow"; `always` writes "1 day ago". Default: `auto`. */
  numeric?: Intl.RelativeTimeFormatNumeric
  /** The length of the unit names. Default: `long`. */
  style?:   Intl.RelativeTimeFormatStyle
  /** The moment to measure from. Default: the current time. */
  now?:     Date | number
}

/**
 * Formats the distance from now to a moment in the current locale, such as "in 3 days".
 *
 * @param value - The moment, as a `Date` or epoch milliseconds.
 * @param options - The unit, numeric mode, style and reference moment.
 * @returns The formatted distance.
 */
export type FormatRelativeTimeFunction = (value: Date | number, options?: FormatRelativeTimeOptions) => string

/**
 * Gives a relative time format function for the current locale.
 *
 * @returns The format function. It changes when the locale changes.
 */
export function useFormatRelativeTime (): FormatRelativeTimeFunction {
  const { locale } = useLocale()

  return useCallback((value, { unit, numeric = 'auto', style, now = Date.now() } = {}) => {
    const { amount, unit: chosen } = relativeTime(value, now, unit)

    return relativeTimeFormatter(locale, { numeric, ...(style && { style }) }).format(amount, chosen)
  }, [locale])
}
