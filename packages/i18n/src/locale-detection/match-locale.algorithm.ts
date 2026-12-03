/**
 * Finds the supported locale that best matches a BCP 47 tag.
 *
 * An exact match wins, without regard to case. Otherwise the first supported locale with the same
 * language subtag wins, so `pt` and `pt-PT` match `pt-BR` when only `pt-BR` is supported.
 * An underscore separator (`en_US`) is read as a dash.
 *
 * @param tag - The locale to match, or nothing.
 * @param supported - The locales the app supports, in order of preference.
 * @returns The matching supported locale, or `undefined` when no locale matches.
 */
export function matchLocale (tag: string | null | undefined, supported: readonly string[]): string | undefined {
  if (!tag) return undefined
  const wanted = tag.trim().replaceAll('_', '-').toLowerCase()
  if (!wanted) return undefined
  const exact = supported.find((locale) => locale.toLowerCase() === wanted)
  if (exact) return exact
  const language = languageOf(wanted)

  return supported.find((locale) => languageOf(locale) === language)
}

/**
 * The language subtag of a locale tag.
 *
 * @param tag - A locale tag such as `pt-BR`.
 * @returns The language subtag in lower case, such as `pt`.
 */
export function languageOf (tag: string): string {
  return (tag.split(/[-_]/, 1)[0] ?? '').toLowerCase()
}
