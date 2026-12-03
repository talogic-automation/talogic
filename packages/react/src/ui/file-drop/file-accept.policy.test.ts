import { acceptsFile, mayAcceptDrag } from './file-accept.policy'

describe('acceptsFile', () => {
  it('accepts every file without a list', () => {
    expect(acceptsFile({ name: 'quote.xlsx', type: '' })).toBe(true)
    expect(acceptsFile({ name: 'quote.xlsx', type: '' }, ' ')).toBe(true)
  })

  it('matches extensions, exact types and wildcards, ignoring case', () => {
    const accept = '.PDF, image/*, text/csv'

    expect(acceptsFile({ name: 'Signed.pdf', type: '' }, accept)).toBe(true)
    expect(acceptsFile({ name: 'logo.png', type: 'image/png' }, accept)).toBe(true)
    expect(acceptsFile({ name: 'rows.csv', type: 'text/csv' }, accept)).toBe(true)
    expect(acceptsFile({ name: 'notes.txt', type: 'text/plain' }, accept)).toBe(false)
  })
})

describe('mayAcceptDrag', () => {
  it('cannot judge a list of extensions while the drag is in progress', () => {
    expect(mayAcceptDrag(['text/plain'], '.pdf')).toBe(true)
  })

  it('refuses a drag whose known types all fail the list', () => {
    expect(mayAcceptDrag(['text/plain'], 'image/*')).toBe(false)
    expect(mayAcceptDrag(['text/plain', 'image/jpeg'], 'image/*')).toBe(true)
  })

  it('gives files of unknown type the benefit of the doubt', () => {
    expect(mayAcceptDrag([''], 'image/*')).toBe(true)
  })
})
