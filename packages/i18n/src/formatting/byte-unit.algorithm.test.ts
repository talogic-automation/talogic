import { describe, expect, it } from '@jest/globals'
import { byteAmount } from './byte-unit.algorithm.ts'

describe('byteAmount', () => {
  it.each([
    [0, 0, 'byte'],
    [999, 999, 'byte'],
    [1000, 1, 'kilobyte'],
    [1_500_000, 1.5, 'megabyte'],
    [2e12, 2, 'terabyte'],
    [3e18, 3000, 'petabyte'],
    [-2000, -2, 'kilobyte'],
  ])('writes %d bytes as %d %s in decimal steps', (bytes, amount, unit) => {
    expect(byteAmount(bytes)).toEqual({ amount, unit, symbol: undefined })
  })

  it('uses steps of 1024 and the binary symbols', () => {
    expect(byteAmount(1024, true)).toEqual({ amount: 1, unit: 'kilobyte', symbol: 'KiB' })
    expect(byteAmount(1536 * 1024, true)).toEqual({ amount: 1.5, unit: 'megabyte', symbol: 'MiB' })
    expect(byteAmount(1000, true)).toEqual({ amount: 1000, unit: 'byte', symbol: 'B' })
  })
})
