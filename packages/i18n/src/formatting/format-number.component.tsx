import { useFormatNumber } from './format-number.hook.ts'

/** Props of {@link FormatNumber}: the value and any `Intl.NumberFormatOptions`. */
export interface FormatNumberProps extends Intl.NumberFormatOptions {
  /** The number. */
  value: number | bigint
}

/**
 * Writes a number in the current locale as plain text, so it fits in any element.
 *
 * @param props - The value, and options such as `style='currency' currency='EUR'` or `notation='compact'`.
 * @returns The formatted number.
 */
export function FormatNumber ({ value, ...options }: FormatNumberProps) {
  return <>{useFormatNumber()(value, options)}</>
}
