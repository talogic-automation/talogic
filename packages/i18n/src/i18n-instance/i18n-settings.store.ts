import type { i18n as I18n } from 'i18next'
import { DEFAULT_LOCALE_STORAGE_KEY } from '../locale-detection/index.ts'

/** The Talogic settings of an i18next instance that i18next itself does not keep. */
export interface I18nSettings {
  /** The locales the app supports, in order of preference. */
  supportedLocales: readonly string[]
  /** The `localStorage` key of the locale the user chose. */
  storageKey:       string
}

const settingsByInstance = new WeakMap<I18n, I18nSettings>()

/**
 * Keeps the settings of an instance that `createI18n` made.
 *
 * @param i18n - The i18next instance.
 * @param settings - Its settings.
 */
export function rememberI18nSettings (i18n: I18n, settings: I18nSettings): void {
  settingsByInstance.set(i18n, settings)
}

/**
 * Reads the settings of an instance. An instance that `createI18n` did not make gets its supported
 * locales from the i18next `supportedLngs` option and the default storage key.
 *
 * @param i18n - The i18next instance.
 * @returns Its settings.
 */
export function readI18nSettings (i18n: I18n): I18nSettings {
  const known = settingsByInstance.get(i18n)
  if (known) return known
  const supported = i18n.options.supportedLngs

  return {
    supportedLocales: supported ? supported.filter((locale) => locale !== 'cimode') : [i18n.language],
    storageKey:       DEFAULT_LOCALE_STORAGE_KEY,
  }
}
