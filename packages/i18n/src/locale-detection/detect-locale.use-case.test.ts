import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals'
import { detectLocale } from './detect-locale.use-case.ts'

const supported = ['en-GB', 'pt-BR', 'ar-EG']
const fallback = 'en-GB'

/**
 * Sets the browser languages for one test.
 *
 * @param languages - The tags of `navigator.languages`.
 */
function browserLanguages (languages: string[]): void {
  jest.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
}

describe('detectLocale', () => {
  beforeEach(() => { localStorage.clear() })
  afterEach(() => { jest.restoreAllMocks() })

  it('uses the stored choice first', async () => {
    localStorage.setItem('talogic.locale', 'ar-EG')
    browserLanguages(['pt-BR'])
    await expect(detectLocale({ supported, fallback, getOsLocale: async () => 'pt-BR' })).resolves.toBe('ar-EG')
  })

  it('reads the stored choice from a custom key', async () => {
    localStorage.setItem('app.lang', 'pt-BR')
    await expect(detectLocale({ supported, fallback, storageKey: 'app.lang' })).resolves.toBe('pt-BR')
  })

  it('uses the operating system locale before the browser languages', async () => {
    browserLanguages(['ar-EG'])
    await expect(detectLocale({ supported, fallback, getOsLocale: async () => 'pt' })).resolves.toBe('pt-BR')
  })

  it('skips an operating system locale that fails or does not match', async () => {
    browserLanguages(['de-DE', 'pt-PT'])
    await expect(detectLocale({ supported, fallback, getOsLocale: () => Promise.reject(new Error('no os')) })).resolves.toBe('pt-BR')
    await expect(detectLocale({ supported, fallback, getOsLocale: async () => 'ja-JP' })).resolves.toBe('pt-BR')
  })

  it('ignores a stored locale that is not supported', async () => {
    localStorage.setItem('talogic.locale', 'fr-FR')
    browserLanguages(['ar'])
    await expect(detectLocale({ supported, fallback })).resolves.toBe('ar-EG')
  })

  it('uses the fallback when nothing matches', async () => {
    browserLanguages(['ja-JP'])
    await expect(detectLocale({ supported, fallback: 'pt-BR' })).resolves.toBe('pt-BR')
  })
})
