import { createInstance, type i18n as I18n } from 'i18next'
import { DEFAULT_LOCALE_STORAGE_KEY, detectLocale } from '../locale-detection/index.ts'
import type { CreateI18nOptions } from './create-i18n.contract.ts'
import { rememberI18nSettings } from './i18n-settings.store.ts'
import { namespaceBackend } from './namespace-backend.client.ts'

/**
 * Creates and initialises the i18next instance of an app.
 *
 * It detects the start locale, loads the start namespaces and resolves when `t` is ready.
 * Plurals use the i18next JSON v4 form (`key_one`, `key_other`).
 *
 * @param options - Translations or a namespace loader, namespaces, locales and detection options.
 * @returns The initialised instance, for `I18nProvider`.
 */
export async function createI18n ({
  resources,
  loadNamespace,
  defaultNamespace,
  namespaces,
  supportedLocales,
  fallbackLocale = 'en-GB',
  detect = {},
}: CreateI18nOptions): Promise<I18n> {
  const storageKey = detect.storageKey ?? DEFAULT_LOCALE_STORAGE_KEY
  const locale = await detectLocale({ ...detect, storageKey, supported: supportedLocales, fallback: fallbackLocale })

  const i18n = createInstance()
  if (loadNamespace) i18n.use(namespaceBackend(loadNamespace))
  rememberI18nSettings(i18n, { supportedLocales, storageKey })

  await i18n.init({
    ...(resources && { resources }),
    partialBundledLanguages: Boolean(resources && loadNamespace),
    lng:                     locale,
    fallbackLng:             fallbackLocale,
    supportedLngs:           [...supportedLocales],
    load:                    'currentOnly',
    ns:                      [...new Set([defaultNamespace, ...namespaces])],
    defaultNS:               defaultNamespace,
    interpolation:           { escapeValue: false },
  })

  return i18n
}
