import { BREAKPOINTS, breakpointQuery } from './breakpoint-query.algorithm'

describe('breakpointQuery', () => {
  it('builds the min-width query of each breakpoint', () => {
    expect(breakpointQuery('md')).toBe('(min-width: 48rem)')
    expect(breakpointQuery('2xl')).toBe('(min-width: 96rem)')
  })

  it('keeps the breakpoints in rising order', () => {
    const widths = Object.values(BREAKPOINTS).map((width) => Number(width.replace('rem', '')))

    expect(widths).toEqual([...widths].sort((first, second) => first - second))
  })
})
