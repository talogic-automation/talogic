import { useFormatDate } from './format-date.hook.ts'

/** Props of {@link FormatDate}: the value and any `Intl.DateTimeFormatOptions`. */
export interface FormatDateProps extends Intl.DateTimeFormatOptions {
  /** The moment, as a `Date` or epoch milliseconds. */
  value: Date | number
}

/**
 * Writes a date, a time or both in the current locale as plain text.
 *
 * @param props - The value, and options such as `dateStyle='medium' timeStyle='short'`.
 * @returns The formatted moment.
 */
export function FormatDate ({ value, ...options }: FormatDateProps) {
  return <>{useFormatDate()(value, options)}</>
}
