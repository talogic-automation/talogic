/** A byte unit that `Intl.NumberFormat` writes with `style: 'unit'`. */
export type ByteUnit = 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte'

/** An amount of data in one unit. */
export interface ByteAmount {
  /** The amount in `unit`. */
  amount: number
  /** The unit of the amount. */
  unit:   ByteUnit
  /** The binary symbol, such as `KiB`, when the amount uses steps of 1024. Undefined for decimal units. */
  symbol: string | undefined
}

const UNITS: readonly ByteUnit[] = ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte', 'petabyte']
const BINARY_SYMBOLS = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB']

/**
 * Gives the largest unit that a size fills, so the amount is from 1 to under 1000 (or 1024).
 * Decimal units step by 1000 (kB, MB). Binary units step by 1024 (KiB, MiB).
 *
 * @param bytes - The size in bytes. A negative size keeps its sign.
 * @param binary - Use steps of 1024 and the binary symbols. Default false.
 * @returns The amount, its unit and, for binary units, its symbol.
 */
export function byteAmount (bytes: number, binary = false): ByteAmount {
  const step = binary ? 1024 : 1000
  let index = 0
  let amount = bytes
  while (Math.abs(amount) >= step && index < UNITS.length - 1) {
    amount /= step
    index += 1
  }

  return { amount, unit: UNITS[index] ?? 'byte', symbol: binary ? BINARY_SYMBOLS[index] : undefined }
}
