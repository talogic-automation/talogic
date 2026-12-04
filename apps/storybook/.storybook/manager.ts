import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

/** The Storybook frame in the talogic identity: the talogic logo, the family violet and Inter. */
addons.setConfig({
  theme: create({
    base:              'light',
    brandTitle:        'talogic design system',
    brandImage:        './talogic-logo.svg',
    brandUrl:          'https://github.com/talogic-automation/talogic',
    colorPrimary:      '#7840de',
    colorSecondary:    '#7840de',
    fontBase:          'Inter, system-ui, sans-serif',
    fontCode:          '"Fira Code", ui-monospace, monospace',
    appBorderRadius:   8,
    inputBorderRadius: 7,
  }),
})
