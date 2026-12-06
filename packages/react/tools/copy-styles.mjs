// Copies the token, component and font stylesheets into dist, the folder the release publishes, so the package exports resolve,
// and the licence and readme, so the published package carries them.
import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
mkdirSync(join(root, 'dist'), { recursive: true })
for (const file of ['tokens.css', 'components.css', 'fonts.css']) {
  copyFileSync(join(root, 'src', 'tokens', file), join(root, 'dist', file))
}
for (const file of ['LICENSE', 'README.md']) {
  copyFileSync(join(root, file), join(root, 'dist', file))
}
