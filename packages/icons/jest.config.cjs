/** Jest runs the tests in jsdom, with Babel for TypeScript and JSX. */
module.exports = {
  preset:             '@monosmith/jest-preset',
  displayName:        'icons',
  testEnvironment:    'jsdom',
  roots:              ['<rootDir>/src'],
  setupFilesAfterEnv: ['<rootDir>/src/testing/jest.setup.ts'],
  transform:          {
    '^.+[.][cm]?[tj]sx?$': ['babel-jest', { presets: [['@babel/preset-env', { targets: { node: 'current' }, loose: true }], '@babel/preset-typescript', ['@babel/preset-react', { runtime: 'automatic' }]] }],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'cjs', 'mjs', 'json'],
  coverageDirectory:    'test-output/jest/coverage',
}
