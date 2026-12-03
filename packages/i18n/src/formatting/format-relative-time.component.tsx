import { type FormatRelativeTimeOptions, useFormatRelativeTime } from './format-relative-time.hook.ts'

/** Props of {@link FormatRelativeTime}. */
export interface FormatRelativeTimeProps extends FormatRelativeTimeOptions {
  /** The moment, as a `Date` or epoch milliseconds. */
  value: Date | number
}

/**
 * Writes the distance from now to a moment in the current locale as plain text, such as "2 hours ago".
 * Without a `unit`, it picks the best unit for the distance. It does not update as time passes.
 *
 * @param props - The value, and the unit, numeric mode, style and reference moment.
 * @returns The formatted distance.
 */
export function FormatRelativeTime ({ value, ...options }: FormatRelativeTimeProps) {
  return <>{useFormatRelativeTime()(value, options)}</>
}
