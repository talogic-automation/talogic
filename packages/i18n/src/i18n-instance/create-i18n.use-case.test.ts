import { beforeEach, describe, expect, it, jest } from '@jest/globals'
import { createI18n } from './create-i18n.use-case.ts'
import { readI18nSettings } from './i18n-settings.store.ts'

const resources = {
  'en-GB': { common: { files_one: '{{count}} file', files_other: '{{count}} files', hello: 'Hello' } },
  'pt-BR': { common: { files_one: '{{count}} arquivo', files_other: '{{count}} arquivos' } },
}

describe('createI18n', () => {
  beforeEach(() => { localStorage.clear() })

  it('starts in the detected locale with JSON v4 plurals', async () => {
    localStorage.setItem('verogic.locale', 'pt-BR')
    const i18n = await createI18n({ resources, defaultNamespace: 'common', namespaces: [], supportedLocales: ['en-GB', 'pt-BR'] })
    expect(i18n.language).toBe('pt-BR')
    expect(i18n.t('files', { count: 1 })).toBe('1 arquivo')
    expect(i18n.t('files', { count: 3 })).toBe('3 arquivos')
  })

  it('falls back to en-GB for a missing key', async () => {
    localStorage.setItem('verogic.locale', 'pt-BR')
    const i18n = await createI18n({ resources, defaultNamespace: 'common', namespaces: [], supportedLocales: ['en-GB', 'pt-BR'] })
    expect(i18n.t('hello')).toBe('Hello')
  })

  it('keeps the supported locales and the storage key', async () => {
    const i18n = await createI18n({ resources, defaultNamespace: 'common', namespaces: [], supportedLocales: ['en-GB', 'pt-BR'], detect: { storageKey: 'app.lang' } })
    expect(readI18nSettings(i18n)).toEqual({ supportedLocales: ['en-GB', 'pt-BR'], storageKey: 'app.lang' })
  })

  it('loads the start namespaces at once and other namespaces on demand', async () => {
    localStorage.setItem('verogic.locale', 'pt-BR')
    const loadNamespace = jest.fn(async (locale: string, namespace: string) => ({ title: `${namespace} in ${locale}` }))
    const i18n = await createI18n({ loadNamespace, defaultNamespace: 'common', namespaces: ['common'], supportedLocales: ['en-GB', 'pt-BR'] })

    expect(i18n.t('title')).toBe('common in pt-BR')
    expect(loadNamespace.mock.calls).toEqual(expect.arrayContaining([['pt-BR', 'common'], ['en-GB', 'common']]))
    expect(loadNamespace).not.toHaveBeenCalledWith('pt-BR', 'settings')

    await i18n.loadNamespaces('settings')
    expect(loadNamespace).toHaveBeenCalledWith('pt-BR', 'settings')
    expect(i18n.t('title', { ns: 'settings' })).toBe('settings in pt-BR')
  })

  it('does not load a bundled namespace again', async () => {
    const loadNamespace = jest.fn(async (_locale: string, _namespace: string) => ({ title: 'loaded' }))
    const i18n = await createI18n({ resources, loadNamespace, defaultNamespace: 'common', namespaces: [], supportedLocales: ['en-GB'] })
    expect(i18n.t('hello')).toBe('Hello')
    expect(loadNamespace).not.toHaveBeenCalledWith('en-GB', 'common')
  })
})
