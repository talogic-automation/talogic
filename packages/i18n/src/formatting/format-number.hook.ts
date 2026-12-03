import { useCallback } from 'react'
import { useLocale } from '../i18n-provider/index.ts'
import { numberFormatter } from './intl-formatter.store.ts'

/**
 * Formats a number in the current locale.
 *
 * @param value - The number.
 * @param options - `Intl.NumberFormatOptions`: style, currency, unit, notation, fraction digits.
 * @returns The formatted number.
 */
export type FormatNumberFunction = (value: number | bigint, options?: Intl.NumberFormatOptions) => string

/**
 * Gives a number format function for the current locale.
 *
 * @returns The format function. It changes when the locale changes.
 */
export function useFormatNumber (): FormatNumberFunction {
  const { locale } = useLocale()

  return useCallback((value, options) => numberFormatter(locale, options).format(value), [locale])
}
