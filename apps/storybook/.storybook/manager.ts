import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

/** The Storybook frame in the verogic identity: the verogic logo, the family violet and Inter. */
addons.setConfig({
  theme: create({
    base:              'light',
    brandTitle:        'verogic design system',
    brandImage:        './verogic-logo.svg',
    brandUrl:          'https://github.com/verogic/verogic',
    colorPrimary:      '#7840de',
    colorSecondary:    '#7840de',
    fontBase:          'Inter, system-ui, sans-serif',
    fontCode:          '"Fira Code", ui-monospace, monospace',
    appBorderRadius:   8,
    inputBorderRadius: 7,
  }),
})
