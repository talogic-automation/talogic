import { beforeEach, describe, expect, it } from '@jest/globals'
import { act, render, screen } from '@testing-library/react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from './i18n-provider.component.tsx'
import { useT } from './translation.hook.ts'

const resources = {
  'en-GB': { common: { title: 'Settings' } },
  'ar-EG': { common: { title: 'الإعدادات' } },
}

/** Writes the translated title. */
function Title () {
  return <h1>{useT()('title')}</h1>
}

describe('I18nProvider', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('lang')
    document.documentElement.removeAttribute('dir')
  })

  it('sets html lang and dir, updates them when the locale changes and puts them back on unmount', async () => {
    const i18n = await createI18n({ resources, defaultNamespace: 'common', namespaces: [], supportedLocales: ['en-GB', 'ar-EG'], detect: { getOsLocale: async () => 'en-GB' } })
    document.documentElement.lang = 'xx'
    const { unmount } = render(<I18nProvider i18n={i18n}><Title /></I18nProvider>)

    expect(screen.getByRole('heading').textContent).toBe('Settings')
    expect(document.documentElement.lang).toBe('en-GB')
    expect(document.documentElement.dir).toBe('ltr')

    await act(async () => { await i18n.changeLanguage('ar-EG') })
    expect(screen.getByRole('heading').textContent).toBe('الإعدادات')
    expect(document.documentElement.lang).toBe('ar-EG')
    expect(document.documentElement.dir).toBe('rtl')

    unmount()
    expect(document.documentElement.lang).toBe('xx')
    expect(document.documentElement.dir).toBe('')
  })
})
