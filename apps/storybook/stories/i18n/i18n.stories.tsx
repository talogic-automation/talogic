import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createI18n,
  FormatBytes,
  FormatDate,
  FormatList,
  FormatNumber,
  FormatRelativeTime,
  I18nProvider,
  useLocale,
  useT,
} from '@talogic/i18n'
import { Button } from '@talogic/react'
import { useState } from 'react'

/** The story's translations, in the i18next JSON v4 plural form. Arabic has six plural categories. */
const resources = {
  'en-GB': { demo: { title: 'Run summary', files_one: '{{count}} file exported', files_other: '{{count}} files exported', locale: 'Locale' } },
  'pt-BR': { demo: { title: 'Resumo da execução', files_zero: '{{count}} arquivos exportados', files_one: '{{count}} arquivo exportado', files_other: '{{count}} arquivos exportados', locale: 'Idioma' } },
  'de-DE': { demo: { title: 'Laufübersicht', files_one: '{{count}} Datei exportiert', files_other: '{{count}} Dateien exportiert', locale: 'Sprache' } },
  'ar-EG': {
    demo: {
      title:       'ملخص التشغيل',
      files_zero:  'لم يتم تصدير أي ملف',
      files_one:   'تم تصدير ملف واحد',
      files_two:   'تم تصدير ملفين',
      files_few:   'تم تصدير {{count}} ملفات',
      files_many:  'تم تصدير {{count}} ملفًا',
      files_other: 'تم تصدير {{count}} ملف',
      locale:      'اللغة',
    },
  },
}

const CURRENCY: Record<string, string> = { 'en-GB': 'GBP', 'pt-BR': 'BRL', 'de-DE': 'EUR', 'ar-EG': 'EGP' }
const COUNTS = [0, 1, 2, 5, 11, 100]

/** The demo: a locale switcher, t with plurals and every format component. */
function Demo () {
  const t = useT('demo')
  const { locale, setLocale, supportedLocales, dir } = useLocale()
  const [now] = useState(() => Date.now())

  return (
    <div dir={dir} className='flex max-w-2xl flex-col gap-6 text-sm'>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='text-muted-foreground'>{t('locale')}</span>
        {supportedLocales.map((option) => (
          <Button key={option} size='sm' variant={option === locale ? 'default' : 'outline'} onClick={() => { void setLocale(option) }}>
            {option}
          </Button>
        ))}
        <span className='text-muted-foreground'>dir={dir}</span>
      </div>

      <section className='flex flex-col gap-1'>
        <h3 className='m-0 text-base font-semibold'>{t('title')}</h3>
        {COUNTS.map((count) => <p key={count} className='m-0'>{t('files', { count })}</p>)}
      </section>

      <dl className='grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2'>
        <dt className='text-muted-foreground'>Currency</dt>
        <dd className='m-0'><FormatNumber value={1234.5} style='currency' currency={CURRENCY[locale] ?? 'EUR'} /></dd>
        <dt className='text-muted-foreground'>Compact</dt>
        <dd className='m-0'><FormatNumber value={1_250_000} notation='compact' /></dd>
        <dt className='text-muted-foreground'>Percent</dt>
        <dd className='m-0'><FormatNumber value={0.425} style='percent' maximumFractionDigits={1} /></dd>
        <dt className='text-muted-foreground'>Unit</dt>
        <dd className='m-0'><FormatNumber value={12.5} style='unit' unit='kilometer-per-hour' /></dd>
        <dt className='text-muted-foreground'>Size</dt>
        <dd className='m-0'><FormatBytes value={1_536_000} />{' · '}<FormatBytes value={1_572_864} binary /></dd>
        <dt className='text-muted-foreground'>Date</dt>
        <dd className='m-0'><FormatDate value={now} dateStyle='full' /></dd>
        <dt className='text-muted-foreground'>Date and time</dt>
        <dd className='m-0'><FormatDate value={now} dateStyle='medium' timeStyle='short' /></dd>
        <dt className='text-muted-foreground'>Relative</dt>
        <dd className='m-0'>
          <FormatRelativeTime value={now - 86_400_000} now={now} />
          {' · '}
          <FormatRelativeTime value={now + 3 * 3_600_000} now={now} />
          {' · '}
          <FormatRelativeTime value={now - 45 * 86_400_000} now={now} />
        </dd>
        <dt className='text-muted-foreground'>List</dt>
        <dd className='m-0'><FormatList items={['CSV', 'JSON Lines', 'Parquet']} /></dd>
        <dt className='text-muted-foreground'>Either</dt>
        <dd className='m-0'><FormatList items={['CSV', 'JSON Lines', 'Parquet']} type='disjunction' /></dd>
      </dl>
    </div>
  )
}

const meta = {
  title:      'Foundations/i18n',
  parameters: { layout: 'padded' },
  loaders:    [async () => ({
    i18n: await createI18n({
      resources,
      defaultNamespace: 'demo',
      namespaces:       ['demo'],
      supportedLocales: ['en-GB', 'pt-BR', 'de-DE', 'ar-EG'],
      detect:           { storageKey: 'talogic.storybook.locale' },
    }),
  })],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Switch the locale to see t with plurals and every formatter change. ar-EG turns the text right to left. */
export const LocaleSwitcher: Story = {
  render: (_args, { loaded }) => <I18nProvider i18n={loaded.i18n as Awaited<ReturnType<typeof createI18n>>}><Demo /></I18nProvider>,
}
