import { describe, expect, it } from '@jest/globals'
import { languageOf, matchLocale } from './match-locale.algorithm.ts'

const supported = ['en-GB', 'pt-BR', 'de-DE']

describe('matchLocale', () => {
  it('matches an exact tag without regard to case', () => {
    expect(matchLocale('PT-br', supported)).toBe('pt-BR')
  })

  it('matches a tag without a region to a supported locale of the same language', () => {
    expect(matchLocale('pt', supported)).toBe('pt-BR')
  })

  it('matches another region of the same language', () => {
    expect(matchLocale('en-US', supported)).toBe('en-GB')
  })

  it('reads an underscore as a dash', () => {
    expect(matchLocale('de_AT', supported)).toBe('de-DE')
  })

  it('gives nothing for an unsupported language or an empty tag', () => {
    expect(matchLocale('fr-FR', supported)).toBeUndefined()
    expect(matchLocale('', supported)).toBeUndefined()
    expect(matchLocale(undefined, supported)).toBeUndefined()
  })
})

describe('languageOf', () => {
  it('gives the lower-case language subtag', () => {
    expect(languageOf('AR-eg')).toBe('ar')
  })
})
