/** Jest runs the tests in jsdom, with Babel for TypeScript and JSX. */
module.exports = {
  displayName:     'i18n',
  preset:          '@monosmith/jest-preset',
  testEnvironment: 'jsdom',
  roots:           ['<rootDir>/src'],
  transform:       {
    '^.+[.][cm]?[tj]sx?$': ['babel-jest', { presets: [['@babel/preset-env', { targets: { node: 'current' }, loose: true }], '@babel/preset-typescript', ['@babel/preset-react', { runtime: 'automatic' }]] }],
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'cjs', 'mjs', 'json'],
  coverageDirectory:    'test-output/jest/coverage',
}
