import { languageOf } from '../locale-detection/index.ts'

/** The writing direction of a locale, as the HTML `dir` attribute takes it. */
export type TextDirection = 'ltr' | 'rtl'

/** The language subtags written right to left. */
const RIGHT_TO_LEFT = new Set(['ar', 'he', 'fa', 'ur'])

/**
 * Gives the writing direction of a locale.
 *
 * @param locale - A locale tag such as `ar-EG` or `en-GB`.
 * @returns `rtl` for Arabic, Hebrew, Persian and Urdu, otherwise `ltr`.
 */
export function textDirection (locale: string): TextDirection {
  return RIGHT_TO_LEFT.has(languageOf(locale)) ? 'rtl' : 'ltr'
}
