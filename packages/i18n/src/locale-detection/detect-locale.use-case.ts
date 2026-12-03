import type { DetectLocaleOptions } from './detect-locale.contract.ts'
import { DEFAULT_LOCALE_STORAGE_KEY, readStoredLocale } from './locale-storage.client.ts'
import { matchLocale } from './match-locale.algorithm.ts'

/**
 * Finds the locale to start the app in.
 *
 * The order is: the locale the user chose (in `localStorage`), the operating system locale (when
 * `getOsLocale` is given), `navigator.languages`, then the fallback. Each source must match a
 * supported locale; a tag without a region matches a supported locale of the same language.
 *
 * @param options - The supported locales, the fallback, the storage key and the OS locale source.
 * @returns The supported locale to use.
 */
export async function detectLocale ({ supported, fallback, storageKey = DEFAULT_LOCALE_STORAGE_KEY, getOsLocale }: DetectLocaleOptions): Promise<string> {
  const stored = matchLocale(readStoredLocale(storageKey), supported)
  if (stored) return stored

  if (getOsLocale) {
    const os = matchLocale(await readOsLocale(getOsLocale), supported)
    if (os) return os
  }

  for (const language of browserLanguages()) {
    const match = matchLocale(language, supported)
    if (match) return match
  }

  return fallback
}

/**
 * Reads the operating system locale. A failure counts as no locale, so detection goes on.
 *
 * @param getOsLocale - The app's OS locale source.
 * @returns The OS locale, or `undefined`.
 */
async function readOsLocale (getOsLocale: () => Promise<string | null | undefined>): Promise<string | null | undefined> {
  try {
    return await getOsLocale()
  } catch {
    return undefined
  }
}

/**
 * The browser languages, in the user's order of preference.
 *
 * @returns The tags of `navigator.languages`, or `navigator.language`, or nothing without a browser.
 */
function browserLanguages (): readonly string[] {
  if (typeof navigator === 'undefined') return []
  if (navigator.languages?.length) return navigator.languages

  return navigator.language ? [navigator.language] : []
}
