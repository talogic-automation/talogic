import { type FormatBytesOptions, useFormatBytes } from './format-bytes.hook.ts'

/** Props of {@link FormatBytes}. */
export interface FormatBytesProps extends FormatBytesOptions {
  /** The size in bytes. */
  value: number
}

/**
 * Writes a size in bytes in the current locale as plain text, in the largest unit the size fills, such as "1.5 MB".
 *
 * @param props - The value, and the options `binary`, `maximumFractionDigits` and `unitDisplay`.
 * @returns The formatted size.
 */
export function FormatBytes ({ value, ...options }: FormatBytesProps) {
  return <>{useFormatBytes()(value, options)}</>
}
