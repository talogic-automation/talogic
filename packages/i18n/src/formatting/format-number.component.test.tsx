import { describe, expect, it } from '@jest/globals'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from '../i18n-provider/index.ts'
import { FormatNumber } from './format-number.component.tsx'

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

describe('FormatNumber', () => {
  it.each([
    ['en-GB', '£1,234.50'],
    ['pt-BR', 'R$ 1.234,50'],
  ])('writes a currency in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatNumber value={1234.5} style='currency' currency={locale === 'en-GB' ? 'GBP' : 'BRL'} />)).toBe(text)
  })

  it.each([
    ['en-GB', '1.2m'],
    ['pt-BR', '1,2 mi'],
  ])('writes a compact number in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatNumber value={1_200_000} notation='compact' />)).toBe(text)
  })

  it.each([
    ['en-GB', '42.5%'],
    ['pt-BR', '42,5%'],
  ])('writes a percent in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatNumber value={0.425} style='percent' maximumFractionDigits={1} />)).toBe(text)
  })

  it.each([
    ['en-GB', '12.5 km'],
    ['pt-BR', '12,5 km'],
  ])('writes a unit in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatNumber value={12.5} style='unit' unit='kilometer' />)).toBe(text)
  })

  it('renders plain text, with no element of its own', async () => {
    const i18n = await createI18n({ resources: { 'en-GB': { common: {} } }, defaultNamespace: 'common', namespaces: [], supportedLocales: ['en-GB'] })
    const { container } = render(<I18nProvider i18n={i18n}><p><FormatNumber value={3} /></p></I18nProvider>)
    const paragraph = container.querySelector('p')

    expect(paragraph?.childNodes).toHaveLength(1)
    expect(paragraph?.firstChild?.nodeType).toBe(Node.TEXT_NODE)
    expect(paragraph?.textContent).toBe('3')
  })
})
