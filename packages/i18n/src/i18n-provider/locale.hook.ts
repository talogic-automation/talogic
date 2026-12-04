import { createContext, useCallback, useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { type I18nSettings, readI18nSettings } from '../i18n-instance/index.ts'
import { matchLocale, storeLocale } from '../locale-detection/index.ts'
import { type TextDirection, textDirection } from '../text-direction/index.ts'

/**
 * The settings of the instance in `I18nProvider`. react-i18next hands hooks a wrapper of the instance,
 * so the provider reads the settings from the instance itself and passes them down here.
 */
export const I18nSettingsContext = createContext<I18nSettings | null>(null)

/** The current locale and the way to change it, from {@link useLocale}. */
export interface LocaleState {
  /** The current locale, such as `pt-BR`. */
  locale:           string
  /**
   * Changes the locale and keeps the choice in `localStorage` for the next start.
   * A tag without a region (`pt`) selects a supported locale of the same language.
   *
   * @throws RangeError when no supported locale matches.
   */
  setLocale:        (locale: string) => Promise<void>
  /** The locales the app supports, in order of preference. */
  supportedLocales: readonly string[]
  /** The writing direction of the current locale. */
  dir:              TextDirection
}

/**
 * Reads the current locale. The component renders again when the locale changes.
 *
 * @returns The locale, its direction, the supported locales and `setLocale`.
 */
export function useLocale (): LocaleState {
  const { i18n } = useTranslation()
  const { supportedLocales, storageKey } = useContext(I18nSettingsContext) ?? readI18nSettings(i18n)
  const locale = i18n.resolvedLanguage ?? i18n.language

  const setLocale = useCallback(async (next: string): Promise<void> => {
    const match = matchLocale(next, supportedLocales)
    if (!match) throw new RangeError(`The locale "${next}" is not supported. Use one of: ${supportedLocales.join(', ')}.`)
    storeLocale(storageKey, match)
    await i18n.changeLanguage(match)
  }, [i18n, supportedLocales, storageKey])

  return { locale, setLocale, supportedLocales, dir: textDirection(locale) }
}
