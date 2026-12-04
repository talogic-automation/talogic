import type { Resource } from 'i18next'
import type { DetectOptions } from '../locale-detection/index.ts'

/**
 * Loads one namespace of one locale, for example with a dynamic `import()` of
 * `locales/<locale>/<namespace>.json`.
 *
 * @param locale - The locale to load, such as `pt-BR`.
 * @param namespace - The namespace to load, such as `common`.
 * @returns The translations of the namespace.
 */
export type LoadNamespace = (locale: string, namespace: string) => Promise<Record<string, unknown>>

/** The options of {@link createI18n}. */
export interface CreateI18nOptions {
  /** Translations bundled with the app, as `{ [locale]: { [namespace]: translations } }`. */
  resources?:       Resource
  /** Loads a namespace when the app first needs it. Bundled `resources` are not loaded again. */
  loadNamespace?:   LoadNamespace
  /** The namespace `t` uses when a key names no namespace. */
  defaultNamespace: string
  /** The namespaces to load before the app starts. Other namespaces load when `useT` asks for them. */
  namespaces:       readonly string[]
  /** The locales the app supports, in order of preference. */
  supportedLocales: readonly string[]
  /** The locale for missing keys and for no detected locale. Default: `en-GB`. */
  fallbackLocale?:  string
  /** How to detect the start locale. */
  detect?:          DetectOptions
}
