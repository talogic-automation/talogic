const UNITS = ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte'] as const

/**
 * Writes a file size in the largest unit that keeps the number at 1 or more, in decimal units (1 kB = 1000 bytes),
 * such as "1.5 MB".
 *
 * @param bytes - The size in bytes.
 * @param locale - The locale for the number and the unit. Default the runtime locale.
 * @returns The size as people read it.
 */
export function formatFileSize (bytes: number, locale?: string): string {
  let value = Math.max(0, bytes)
  let unit = 0
  while (value >= 1000 && unit < UNITS.length - 1) {
    value /= 1000
    unit += 1
  }

  return new Intl.NumberFormat(locale, { style: 'unit', unit: UNITS[unit], unitDisplay: 'short', maximumFractionDigits: unit === 0 ? 0 : 1 }).format(value)
}
