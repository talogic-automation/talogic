import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

/** The Storybook frame in the Talogic identity: the family violet, Inter, and the design system name. */
addons.setConfig({
  theme: create({
    base:              'light',
    brandTitle:        'Talogic design system',
    brandUrl:          'https://github.com/talogic-automation/talogic',
    colorPrimary:      '#7840de',
    colorSecondary:    '#7840de',
    fontBase:          'Inter, system-ui, sans-serif',
    fontCode:          '"Fira Code", ui-monospace, monospace',
    appBorderRadius:   8,
    inputBorderRadius: 7,
  }),
})
