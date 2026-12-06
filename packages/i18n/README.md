# @talogic/i18n

The standard way for every talogic web app and Tauri app to translate text and to format numbers,
dates, relative times and lists. It uses [i18next](https://www.i18next.com) and
[react-i18next](https://react.i18next.com) with the native i18next JSON v4 plurals. The fallback locale
is `en-GB`.

## Install

```sh
npm install @talogic/i18n
```

The package needs `react` and `react-dom` 19. It brings `i18next` and `react-i18next` with it.

## Translation files

Keep one JSON file for each locale and namespace:

```
src/locales/
  en-GB/
    common.json
    settings.json
  pt-BR/
    common.json
    settings.json
```

Plurals use the i18next JSON v4 suffixes. Each language uses the categories of its own plural rules:
`en-GB` uses `_one` and `_other`, `ar-EG` uses `_zero`, `_one`, `_two`, `_few`, `_many` and `_other`.

The plural rules of `Intl` put 0 in the `one` category for Portuguese, but Portuguese says "0 arquivos". Add a
`_zero` key to every plural in `pt-BR` and `pt-PT`: i18next uses a `_zero` key for a count of 0 in every language.

```json
{
  "files_zero": "{{count}} arquivos exportados",
  "files_one": "{{count}} arquivo exportado",
  "files_other": "{{count}} arquivos exportados"
}
```

```json
{
  "title": "Run summary",
  "files_one": "{{count}} file exported",
  "files_other": "{{count}} files exported"
}
```

## Set up a web app

Create the instance before the first render. Bundle the start namespace and load the other namespaces
when a component first asks for them.

```tsx
import { createI18n, I18nProvider } from '@talogic/i18n'
import { Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app.component'

const i18n = await createI18n({
  defaultNamespace: 'common',
  namespaces:       ['common'],
  supportedLocales: ['en-GB', 'pt-BR', 'de-DE', 'ar-EG'],
  loadNamespace:    async (locale, namespace) => (await import(`./locales/${locale}/${namespace}.json`)).default,
})

createRoot(document.getElementById('root')!).render(
  <I18nProvider i18n={i18n}>
    <Suspense fallback={null}>
      <App />
    </Suspense>
  </I18nProvider>,
)
```

`createI18n` takes these options:

| Option | Purpose |
|---|---|
| `resources` | Translations bundled with the app, as `{ [locale]: { [namespace]: translations } }`. |
| `loadNamespace(locale, namespace)` | Loads a namespace when the app needs it. It returns a promise of the translations. Bundled `resources` are not loaded again. |
| `defaultNamespace` | The namespace that `t` uses when the key names no namespace. |
| `namespaces` | The namespaces to load before the first render. |
| `supportedLocales` | The locales of the app, in order of preference. Include the fallback locale. |
| `fallbackLocale` | The locale for missing keys and for no detected locale. Default: `en-GB`. |
| `detect` | `storageKey` (default `talogic.locale`) and `getOsLocale`. |

A namespace that is not loaded makes the component suspend. Put a `Suspense` boundary above it.

## Set up a Tauri app

A Tauri app gives the operating system locale to the detection. Pass `locale` from
`@tauri-apps/plugin-os`. This package does not depend on Tauri.

```tsx
import { locale } from '@tauri-apps/plugin-os'
import { createI18n } from '@talogic/i18n'

const i18n = await createI18n({
  defaultNamespace: 'common',
  namespaces:       ['common'],
  supportedLocales: ['en-GB', 'pt-BR'],
  loadNamespace:    async (lng, ns) => (await import(`./locales/${lng}/${ns}.json`)).default,
  detect:           { getOsLocale: locale },
})
```

### Locale detection

`detectLocale` (and `createI18n`) find the start locale in this order:

1. The locale that the user chose before, from `localStorage`.
2. The operating system locale, when the app gives `getOsLocale`. An error skips this step.
3. `navigator.languages`.
4. The fallback locale.

Each source must match a supported locale. A tag without a region, or with a different region, matches
the first supported locale of the same language: `pt` and `pt-PT` match `pt-BR`.

## Translate

```tsx
import { Trans, useLocale, useT } from '@talogic/i18n'

export function RunSummary ({ files }: { files: number }) {
  const t = useT('runs')
  const { locale, setLocale, supportedLocales, dir } = useLocale()

  return (
    <section>
      <h2>{t('title')}</h2>
      <p>{t('files', { count: files })}</p>
      <Trans t={t} i18nKey='help' components={{ link: <a href='/help' /> }} />
      <select value={locale} onChange={(event) => { void setLocale(event.target.value) }}>
        {supportedLocales.map((option) => <option key={option}>{option}</option>)}
      </select>
    </section>
  )
}
```

- `useT(namespace?)` gives the `t` function of a namespace. Without a namespace, it uses the default
  namespace.
- `useLocale()` gives `locale`, `dir`, `supportedLocales` and `setLocale`. `setLocale` keeps the choice in
  `localStorage` for the next start. It rejects a locale that the app does not support with a
  `RangeError`.
- `I18nProvider` sets `<html lang>` and `<html dir>` when the locale changes. Arabic, Hebrew, Persian and
  Urdu use `dir="rtl"`. When the provider unmounts, it puts back the earlier values.
- `Trans` is the react-i18next component, for translations with markup.

## Type the keys

Declare the resources of the app with i18next module augmentation. Then `t` accepts only the keys of
the namespace and gives an error for an unknown key. Put the declaration in a `.d.ts` file that the
app's `tsconfig.json` includes, for example `src/i18next.d.ts`:

```ts
import 'i18next'
import type common from './locales/en-GB/common.json'
import type settings from './locales/en-GB/settings.json'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    resources: {
      common:   typeof common
      settings: typeof settings
    }
  }
}
```

The `en-GB` files are the source of the types. The other locales must have the same keys.
`resolveJsonModule` must be on in the app's `tsconfig.json`.

## Format

Every formatter uses the current locale and changes when the locale changes. The `Intl` formatters
are kept in a cache, by locale and options, so that each render uses them again. The components
write plain text with no element of their own, so you can put them in any element.

| Component | Hook | Options |
|---|---|---|
| `<FormatNumber value={1234.5} style='currency' currency='EUR' />` | `useFormatNumber()(value, options)` | All `Intl.NumberFormatOptions`: `style` (`currency`, `percent`, `unit`), `currency`, `unit`, `notation='compact'`, `minimumFractionDigits`, `maximumFractionDigits` |
| `<FormatDate value={date} dateStyle='medium' timeStyle='short' />` | `useFormatDate()(value, options)` | All `Intl.DateTimeFormatOptions` |
| `<FormatRelativeTime value={date} />` | `useFormatRelativeTime()(value, options)` | `unit`, `numeric` (default `auto`), `style`, `now` |
| `<FormatList items={['A', 'B', 'C']} type='disjunction' />` | `useFormatList()(items, options)` | `type` (`conjunction`, `disjunction`, `unit`), `style` |
| `<FormatBytes value={1_500_000} />` | `useFormatBytes()(bytes, options)` | `binary` (steps of 1024, `KiB`), `maximumFractionDigits` (default 1), `unitDisplay` |

`FormatRelativeTime` measures from now to `value` (a `Date` or epoch milliseconds). Without a `unit`, it
uses the largest unit that the distance fills: seconds, minutes, hours, days, weeks, months, then years.
With `numeric='auto'`, it writes "yesterday" in place of "1 day ago". The text does not update as time
passes. Give a new `now` to update it.

`FormatBytes` uses the largest unit that the size fills, so 1 500 000 bytes is "1.5 MB". By default it
uses steps of 1000 (kB, MB, GB). With `binary`, it uses steps of 1024 and writes the binary symbols
(KiB, MiB, GiB).

```tsx
const formatNumber = useFormatNumber()
const label = formatNumber(0.425, { style: 'percent', maximumFractionDigits: 1 }) // "42.5%" in en-GB
```

## Other exports

- `detectLocale(options)` finds a locale without an i18next instance.
- `matchLocale(tag, supported)` gives the supported locale that matches a tag, or `undefined`.
- `textDirection(locale)` gives `ltr` or `rtl`.
- `DEFAULT_LOCALE_STORAGE_KEY` is `talogic.locale`.

## Releases

Nobody sets a version or a tag by hand. On every merge to `main`, `smith ci release` reads the
conventional commits, sets the version, builds and publishes the package to npm.
