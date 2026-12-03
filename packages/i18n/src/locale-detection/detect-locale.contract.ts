/** How {@link detectLocale} finds the locale. `createI18n` takes the same options without the locale lists. */
export interface DetectOptions {
  /** The `localStorage` key of the locale the user chose. Default: `talogic.locale`. */
  storageKey?:  string
  /**
   * Gives the operating system locale. A Tauri app passes `locale` from `@tauri-apps/plugin-os`.
   * An error or `undefined` skips this step.
   */
  getOsLocale?: () => Promise<string | null | undefined>
}

/** The options of {@link detectLocale}. */
export interface DetectLocaleOptions extends DetectOptions {
  /** The locales the app supports, in order of preference. */
  supported: readonly string[]
  /** The locale to use when no other source matches a supported locale. */
  fallback:  string
}
