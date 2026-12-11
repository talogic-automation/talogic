import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import remarkGfm from 'remark-gfm'

/**
 * The source of a workspace package entry, so stories show edits at once, without a package build first.
 *
 * @param path - The path of the entry under `packages/`.
 * @returns The absolute path of the entry.
 */
const source = (path: string): string => fileURLToPath(new URL(`../../../packages/${path}`, import.meta.url))

/**
 * Storybook for the verogic design system: the guides under `docs`, then every story under `stories`, against the
 * package source. Every component gets a Docs page with its props table.
 */
const config: StorybookConfig = {
  framework:  '@storybook/react-vite',
  stories:    ['../docs/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  // GitHub-flavoured Markdown, for the tables of the guides.
  addons:     [{ name: '@storybook/addon-docs', options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } }],
  core:       { disableTelemetry: true },
  // The verogic logo of the Storybook frame.
  staticDirs: ['../public'],
  viteFinal:  (viteConfig) => ({
    ...viteConfig,
    plugins: [...(viteConfig.plugins ?? []), react(), tailwindcss()],
    resolve: {
      ...viteConfig.resolve,
      alias: [
        { find: /^@verogic\/react$/, replacement: source('react/src/index.ts') },
        { find: /^@verogic\/icons$/, replacement: source('icons/src/index.ts') },
        { find: /^@verogic\/icons\/catalogue$/, replacement: source('icons/src/catalogue.ts') },
        { find: /^@verogic\/i18n$/, replacement: source('i18n/src/index.ts') },
        { find: /^@verogic\/editor$/, replacement: source('editor/src/index.ts') },
      ],
    },
  }),
}

export default config
