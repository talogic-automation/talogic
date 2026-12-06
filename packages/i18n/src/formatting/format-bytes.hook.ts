import { useCallback } from 'react'
import { useLocale } from '../i18n-provider/index.ts'
import { byteAmount } from './byte-unit.algorithm.ts'
import { numberFormatter } from './intl-formatter.store.ts'

/** Options of {@link FormatBytesFunction}. */
export interface FormatBytesOptions {
  /** Use steps of 1024 and the binary symbols (KiB, MiB). Default false: steps of 1000 (kB, MB). */
  binary?:                boolean
  /** The most fraction digits. Default 1. */
  maximumFractionDigits?: number
  /** The unit display: `short` (kB), `narrow` (kB) or `long` (kilobytes). Decimal units only. Default `short`. */
  unitDisplay?:           Intl.NumberFormatOptions['unitDisplay']
}

/**
 * Formats a size in bytes in the current locale, in the largest unit the size fills.
 *
 * @param bytes - The size in bytes.
 * @param options - `binary`, `maximumFractionDigits` and `unitDisplay`.
 * @returns The formatted size, such as "1.5 MB".
 */
export type FormatBytesFunction = (bytes: number, options?: FormatBytesOptions) => string

/**
 * Gives a byte-size format function for the current locale.
 *
 * @returns The format function. It changes when the locale changes.
 */
export function useFormatBytes (): FormatBytesFunction {
  const { locale } = useLocale()

  return useCallback((bytes, { binary = false, maximumFractionDigits = 1, unitDisplay = 'short' } = {}) => {
    const { amount, unit, symbol } = byteAmount(bytes, binary)

    return symbol
      ? `${numberFormatter(locale, { maximumFractionDigits }).format(amount)} ${symbol}`
      : numberFormatter(locale, { style: 'unit', unit, unitDisplay, maximumFractionDigits }).format(amount)
  }, [locale])
}
