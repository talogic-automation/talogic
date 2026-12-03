import { describe, expect, it } from '@jest/globals'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from '../i18n-provider/index.ts'
import { FormatRelativeTime } from './format-relative-time.component.tsx'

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

const now = Date.UTC(2026, 0, 15, 12)
const hour = 60 * 60 * 1000
const day = 24 * hour

describe('FormatRelativeTime', () => {
  it.each([
    ['en-GB', 'yesterday'],
    ['pt-BR', 'ontem'],
  ])('writes one day ago in words in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatRelativeTime value={now - day} now={now} />)).toBe(text)
  })

  it.each([
    ['en-GB', 'in 3 hours'],
    ['pt-BR', 'em 3 horas'],
  ])('picks the best unit in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatRelativeTime value={now + 3 * hour} now={now} />)).toBe(text)
  })

  it.each([
    ['en-GB', '1 day ago'],
    ['pt-BR', 'há 1 dia'],
  ])('writes numbers with numeric always in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatRelativeTime value={new Date(now - day)} now={now} numeric='always' />)).toBe(text)
  })

  it('uses the given unit', async () => {
    expect(await textIn('en-GB', <FormatRelativeTime value={now - 2 * day} now={now} unit='hour' />)).toBe('48 hours ago')
  })
})
