/** The `localStorage` key that keeps the locale the user chose, when the app gives no other key. */
export const DEFAULT_LOCALE_STORAGE_KEY = 'talogic.locale'

/**
 * Reads the locale the user chose before.
 *
 * Storage can be absent (server rendering) or blocked (private mode): then there is no stored locale.
 *
 * @param storageKey - The `localStorage` key.
 * @returns The stored locale, or `undefined`.
 */
export function readStoredLocale (storageKey: string): string | undefined {
  try {
    return globalThis.localStorage?.getItem(storageKey) ?? undefined
  } catch {
    return undefined
  }
}

/**
 * Keeps the locale the user chose, for the next start of the app.
 *
 * A blocked or absent storage is ignored: the choice then lasts for this session only.
 *
 * @param storageKey - The `localStorage` key.
 * @param locale - The chosen locale.
 */
export function storeLocale (storageKey: string, locale: string): void {
  try {
    globalThis.localStorage?.setItem(storageKey, locale)
  } catch {
    // Storage is blocked. The choice lasts for this session only.
  }
}
