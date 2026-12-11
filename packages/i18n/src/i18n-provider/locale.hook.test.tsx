import { beforeEach, describe, expect, it } from '@jest/globals'
import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from './i18n-provider.component.tsx'
import { useLocale } from './locale.hook.ts'

const resources = { 'en-GB': { common: {} }, 'pt-BR': { common: {} }, 'ar-EG': { common: {} } }

/**
 * Renders useLocale under a provider.
 *
 * @param storageKey - The storage key, when not the default.
 * @returns The hook result.
 */
async function renderLocale (storageKey?: string) {
  const i18n = await createI18n({
    resources,
    defaultNamespace: 'common',
    namespaces:       [],
    supportedLocales: ['en-GB', 'pt-BR', 'ar-EG'],
    detect:           { getOsLocale: async () => 'en-GB', ...(storageKey && { storageKey }) },
  })
  const wrapper = ({ children }: { children: ReactNode }) => <I18nProvider i18n={i18n}>{children}</I18nProvider>

  return renderHook(() => useLocale(), { wrapper })
}

describe('useLocale', () => {
  beforeEach(() => { localStorage.clear() })

  it('gives the locale, its direction and the supported locales', async () => {
    const { result } = await renderLocale()
    expect(result.current).toMatchObject({ locale: 'en-GB', dir: 'ltr', supportedLocales: ['en-GB', 'pt-BR', 'ar-EG'] })
  })

  it('changes the locale and keeps the choice in storage', async () => {
    const { result } = await renderLocale()
    await act(async () => { await result.current.setLocale('ar') })
    expect(result.current.locale).toBe('ar-EG')
    expect(result.current.dir).toBe('rtl')
    expect(localStorage.getItem('verogic.locale')).toBe('ar-EG')
  })

  it('keeps the choice under a custom storage key', async () => {
    const { result } = await renderLocale('app.lang')
    await act(async () => { await result.current.setLocale('pt-BR') })
    expect(localStorage.getItem('app.lang')).toBe('pt-BR')
  })

  it('rejects an unsupported locale', async () => {
    const { result } = await renderLocale()
    await expect(result.current.setLocale('ja-JP')).rejects.toThrow(RangeError)
    expect(result.current.locale).toBe('en-GB')
  })
})
