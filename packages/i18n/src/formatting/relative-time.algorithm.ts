const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEK = 7 * DAY
const MONTH = 30.436875 * DAY
const YEAR = 365.2425 * DAY

/** The length of each unit in milliseconds. */
const UNIT_LENGTH: Record<Intl.RelativeTimeFormatUnitSingular, number> = {
  second: SECOND, minute: MINUTE, hour: HOUR, day: DAY, week: WEEK, month: MONTH, quarter: 3 * MONTH, year: YEAR,
}

/** An amount of time in one unit, as `Intl.RelativeTimeFormat.format` takes it. */
export interface RelativeTime {
  /** The signed amount: negative in the past, positive in the future. */
  amount: number
  /** The unit of the amount. */
  unit:   Intl.RelativeTimeFormatUnitSingular
}

/**
 * Gives the distance from now to a moment, in the given unit or in the best unit for its size.
 *
 * The best unit is the largest one the distance fills: under a minute in seconds, under an hour in
 * minutes, under a day in hours, under a week in days, under a month in weeks, under a year in
 * months, otherwise in years.
 *
 * @param value - The moment.
 * @param now - The moment to measure from.
 * @param unit - The unit to use. Default: the best unit.
 * @returns The rounded amount and its unit.
 */
export function relativeTime (value: Date | number, now: Date | number, unit?: Intl.RelativeTimeFormatUnitSingular): RelativeTime {
  const distance = Number(value) - Number(now)
  const chosen = unit ?? bestUnit(Math.abs(distance))

  return { amount: Math.round(distance / UNIT_LENGTH[chosen]), unit: chosen }
}

/**
 * The largest unit a distance fills.
 *
 * @param distance - The distance in milliseconds, not negative.
 * @returns The unit.
 */
function bestUnit (distance: number): Intl.RelativeTimeFormatUnitSingular {
  if (distance < MINUTE) return 'second'
  if (distance < HOUR) return 'minute'
  if (distance < DAY) return 'hour'
  if (distance < WEEK) return 'day'
  if (distance < MONTH) return 'week'
  if (distance < YEAR) return 'month'

  return 'year'
}
