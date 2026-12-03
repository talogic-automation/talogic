/** Formatters made before, by kind, locale and options. Intl formatters are slow to make and safe to share. */
const formatters = new Map<string, unknown>()

/**
 * Gives a formatter from the cache, or makes it and keeps it.
 *
 * @param kind - The formatter kind, such as `number`.
 * @param locale - The locale.
 * @param options - The formatter options.
 * @param make - Makes the formatter when the cache has none.
 * @returns The formatter.
 */
function cached<T> (kind: string, locale: string, options: object | undefined, make: () => T): T {
  const key = `${kind}|${locale}|${JSON.stringify(options ?? {})}`
  let formatter = formatters.get(key) as T | undefined
  if (formatter === undefined) {
    formatter = make()
    formatters.set(key, formatter)
  }

  return formatter
}

/**
 * Gives a shared `Intl.NumberFormat`.
 *
 * @param locale - The locale.
 * @param options - The number format options.
 * @returns The formatter.
 */
export function numberFormatter (locale: string, options?: Intl.NumberFormatOptions): Intl.NumberFormat {
  return cached('number', locale, options, () => new Intl.NumberFormat(locale, options))
}

/**
 * Gives a shared `Intl.DateTimeFormat`.
 *
 * @param locale - The locale.
 * @param options - The date and time format options.
 * @returns The formatter.
 */
export function dateFormatter (locale: string, options?: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  return cached('date', locale, options, () => new Intl.DateTimeFormat(locale, options))
}

/**
 * Gives a shared `Intl.RelativeTimeFormat`.
 *
 * @param locale - The locale.
 * @param options - The relative time format options.
 * @returns The formatter.
 */
export function relativeTimeFormatter (locale: string, options?: Intl.RelativeTimeFormatOptions): Intl.RelativeTimeFormat {
  return cached('relative', locale, options, () => new Intl.RelativeTimeFormat(locale, options))
}

/**
 * Gives a shared `Intl.ListFormat`.
 *
 * @param locale - The locale.
 * @param options - The list format options.
 * @returns The formatter.
 */
export function listFormatter (locale: string, options?: Intl.ListFormatOptions): Intl.ListFormat {
  return cached('list', locale, options, () => new Intl.ListFormat(locale, options))
}
