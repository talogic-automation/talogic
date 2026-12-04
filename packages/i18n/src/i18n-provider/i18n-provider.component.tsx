import type { i18n as I18n } from 'i18next'
import { type ReactNode, useEffect, useMemo } from 'react'
import { I18nextProvider } from 'react-i18next'
import { readI18nSettings } from '../i18n-instance/index.ts'
import { textDirection } from '../text-direction/index.ts'
import { I18nSettingsContext } from './locale.hook.ts'

/** Props of {@link I18nProvider}. */
export interface I18nProviderProps {
  /** The instance that `createI18n` made. */
  i18n:     I18n
  /** The app. */
  children: ReactNode
}

/**
 * Gives the i18next instance to every `useT`, `useLocale` and format component below it.
 * It also keeps `<html lang>` and `<html dir>` equal to the current locale, and puts back the earlier
 * values when it unmounts.
 *
 * @param props - The instance and the app.
 * @returns The provider.
 */
export function I18nProvider ({ i18n, children }: I18nProviderProps) {
  const settings = useMemo(() => readI18nSettings(i18n), [i18n])

  useEffect(() => {
    const root = globalThis.document?.documentElement
    if (!root) return
    const previous = { lang: root.lang, dir: root.dir }
    const apply = (locale: string): void => {
      if (!locale) return
      root.lang = locale
      root.dir = textDirection(locale)
    }

    apply(i18n.resolvedLanguage ?? i18n.language)
    i18n.on('languageChanged', apply)

    return () => {
      i18n.off('languageChanged', apply)
      root.lang = previous.lang
      root.dir = previous.dir
    }
  }, [i18n])

  return (
    <I18nSettingsContext value={settings}>
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </I18nSettingsContext>
  )
}
