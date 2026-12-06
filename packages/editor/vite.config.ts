import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import packageJson from './package.json' with { type: 'json' }

/** Every runtime and peer dependency stays external, so the consumer's bundler resolves one copy of each. */
const external = [...Object.keys(packageJson.dependencies), ...Object.keys(packageJson.peerDependencies)]

/** Library build: ES modules for the editor. The consumer's Tailwind scans the package for its classes. */
export default defineConfig(({ command }) => {
  // A NODE_ENV left in the shell would make the build ship React's development JSX runtime.
  if (command === 'build') process.env.NODE_ENV = 'production'

  return {
    plugins: [react()],
    build:   {
      lib:           { entry: 'src/index.ts', formats: ['es'], fileName: 'index' },
      emptyOutDir:   false,
      sourcemap:     true,
      rollupOptions: { external: (id) => external.some((name) => id === name || id.startsWith(`${name}/`)) },
    },
  }
})
