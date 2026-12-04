import { describe, expect, it } from '@jest/globals'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { createI18n } from '../i18n-instance/index.ts'
import { I18nProvider } from '../i18n-provider/index.ts'
import { FormatList } from './format-list.component.tsx'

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

describe('FormatList', () => {
  it.each([
    ['en-GB', 'conjunction', 'CSV, JSON and Parquet'],
    ['pt-BR', 'conjunction', 'CSV, JSON e Parquet'],
    ['en-GB', 'disjunction', 'CSV, JSON or Parquet'],
    ['pt-BR', 'disjunction', 'CSV, JSON ou Parquet'],
  ] as const)('writes a %s %s list', async (locale, type, text) => {
    expect(await textIn(locale, <FormatList items={['CSV', 'JSON', 'Parquet']} type={type} />)).toBe(text)
  })
})
