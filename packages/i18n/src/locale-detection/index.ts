export type { DetectLocaleOptions, DetectOptions } from './detect-locale.contract.ts'
export { detectLocale } from './detect-locale.use-case.ts'
export { DEFAULT_LOCALE_STORAGE_KEY, storeLocale } from './locale-storage.client.ts'
export { languageOf, matchLocale } from './match-locale.algorithm.ts'
