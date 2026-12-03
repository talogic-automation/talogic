import { describe, expect, it } from '@jest/globals'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from '../i18n-provider/index.ts'
import { FormatDate } from './format-date.component.tsx'

/**
 * Renders an element under a provider in one locale.
 *
 * @param locale - The locale.
 * @param element - The element.
 * @returns The rendered text, with every kind of space as a plain space.
 */
async function textIn (locale: string, element: ReactNode): Promise<string> {
  const i18n = await createI18n({
    resources:        { [locale]: { common: {} } },
    defaultNamespace: 'common',
    namespaces:       [],
    supportedLocales: [locale],
    fallbackLocale:   locale,
    detect:           { storageKey: 'test.locale', getOsLocale: async () => locale },
  })
  const { container } = render(<I18nProvider i18n={i18n}><p>{element}</p></I18nProvider>)

  return (container.textContent ?? '').replaceAll(/\s/g, ' ')
}

const moment = new Date(Date.UTC(2026, 2, 9, 14, 30))

describe('FormatDate', () => {
  it.each([
    ['en-GB', '9 March 2026'],
    ['pt-BR', '9 de março de 2026'],
  ])('writes a long date in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatDate value={moment} dateStyle='long' timeZone='UTC' />)).toBe(text)
  })

  it.each([
    ['en-GB', '09/03/2026, 14:30'],
    ['pt-BR', '09/03/2026, 14:30'],
  ])('writes a short date and time in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatDate value={moment.getTime()} dateStyle='short' timeStyle='short' timeZone='UTC' />)).toBe(text)
  })
})
