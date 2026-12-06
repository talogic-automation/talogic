import { formatFileSize } from './file-size.mapper'

describe('formatFileSize', () => {
  it('picks the largest unit that keeps the number at 1 or more', () => {
    expect(formatFileSize(512, 'en')).toBe('512 byte')
    expect(formatFileSize(1500, 'en')).toBe('1.5 kB')
    expect(formatFileSize(2_340_000, 'en')).toBe('2.3 MB')
  })

  it('follows the locale', () => {
    expect(formatFileSize(1500, 'pt-BR')).toBe('1,5 kB')
  })
})
