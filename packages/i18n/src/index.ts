// Set-up: create the instance and detect the locale.
export { createI18n } from './i18n-instance/index.ts'
export type { CreateI18nOptions, LoadNamespace } from './i18n-instance/index.ts'
export { DEFAULT_LOCALE_STORAGE_KEY, detectLocale, matchLocale } from './locale-detection/index.ts'
export type { DetectLocaleOptions, DetectOptions } from './locale-detection/index.ts'
export { textDirection } from './text-direction/index.ts'
export type { TextDirection } from './text-direction/index.ts'

// React: the provider, translation and locale hooks.
export { I18nProvider, useLocale, useT } from './i18n-provider/index.ts'
export type { I18nProviderProps, LocaleState } from './i18n-provider/index.ts'
export { Trans } from 'react-i18next'

// Formatting in the current locale.
export {
  FormatBytes, FormatDate, FormatList, FormatNumber, FormatRelativeTime,
  useFormatBytes, useFormatDate, useFormatList, useFormatNumber, useFormatRelativeTime,
} from './formatting/index.ts'
export type {
  FormatBytesFunction, FormatBytesOptions, FormatBytesProps,
  FormatDateFunction, FormatDateProps, FormatListFunction, FormatListProps, FormatNumberFunction, FormatNumberProps,
  FormatRelativeTimeFunction, FormatRelativeTimeOptions, FormatRelativeTimeProps,
} from './formatting/index.ts'
