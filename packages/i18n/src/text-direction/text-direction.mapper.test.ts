import { describe, expect, it } from '@jest/globals'
import { textDirection } from './text-direction.mapper.ts'

describe('textDirection', () => {
  it.each(['ar', 'ar-EG', 'he-IL', 'fa-IR', 'ur-PK'])('writes %s right to left', (locale) => {
    expect(textDirection(locale)).toBe('rtl')
  })

  it.each(['en-GB', 'pt-BR', 'de-DE', 'arn-CL'])('writes %s left to right', (locale) => {
    expect(textDirection(locale)).toBe('ltr')
  })
})
