import { describe, expect, it } from '@jest/globals'
import { relativeTime } from './relative-time.algorithm.ts'

const now = Date.UTC(2026, 0, 15, 12)
const second = 1000
const minute = 60 * second
const hour = 60 * minute
const day = 24 * hour

describe('relativeTime', () => {
  it.each([
    [-30 * second, -30, 'second'],
    [5 * minute, 5, 'minute'],
    [-3 * hour, -3, 'hour'],
    [-day, -1, 'day'],
    [6 * day, 6, 'day'],
    [14 * day, 2, 'week'],
    [-90 * day, -3, 'month'],
    [800 * day, 2, 'year'],
  ])('writes a distance of %i ms as %i %s', (distance, amount, unit) => {
    expect(relativeTime(now + distance, now)).toEqual({ amount, unit })
  })

  it('uses the given unit', () => {
    expect(relativeTime(new Date(now + 2 * day), new Date(now), 'hour')).toEqual({ amount: 48, unit: 'hour' })
  })
})
