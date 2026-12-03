import { addTags, splitTags } from './tag-entry.algorithm'

const isMail = (tag: string) => tag.includes('@')

describe('splitTags', () => {
  it('splits on commas, semicolons, new lines and tabs, and drops empty parts', () => {
    expect(splitTags(' ana@pargic.com, bo@pargic.com;\ncy@pargic.com\t, ')).toEqual(['ana@pargic.com', 'bo@pargic.com', 'cy@pargic.com'])
  })
})

describe('addTags', () => {
  it('skips a tag already in the list, ignoring case', () => {
    expect(addTags(['React'], ['react', 'Vue'])).toEqual({ tags: ['React', 'Vue'], rejected: [] })
  })

  it('keeps duplicates when allowed', () => {
    expect(addTags(['a'], ['a'], { allowDuplicates: true }).tags).toEqual(['a', 'a'])
  })

  it('rejects what validate refuses and what does not fit under max', () => {
    expect(addTags(['a@x.io'], ['b@x.io', 'nope', 'c@x.io'], { validate: isMail, max: 2 })).toEqual({ tags: ['a@x.io', 'b@x.io'], rejected: ['nope', 'c@x.io'] })
  })
})
