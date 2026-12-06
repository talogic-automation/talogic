import { describe, expect, it } from '@jest/globals'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from '../i18n-provider/index.ts'
import { FormatBytes } from './format-bytes.component.tsx'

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

  return (container.textContent ?? '').replaceAll(/\s/gu, ' ')
}

describe('FormatBytes', () => {
  it.each([
    ['en-GB', '1.5 MB'],
    ['pt-BR', '1,5 MB'],
  ])('writes a decimal size in %s', async (locale, text) => {
    expect(await textIn(locale, <FormatBytes value={1_500_000} />)).toBe(text)
  })

  it('writes a binary size with its symbol', async () => {
    expect(await textIn('en-GB', <FormatBytes value={1536} binary />)).toBe('1.5 KiB')
  })

  it('writes the long unit name', async () => {
    expect(await textIn('en-GB', <FormatBytes value={2000} unitDisplay='long' />)).toBe('2 kilobytes')
  })
})
