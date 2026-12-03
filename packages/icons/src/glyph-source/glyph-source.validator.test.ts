import { GLYPH_ROOT, validateGlyphNames, validateGlyphSource } from './glyph-source.validator.ts'

const svg = (body: string): string => `${GLYPH_ROOT}\n  ${body}\n</svg>\n`

describe('validateGlyphSource', () => {
  it('accepts a valid source and keeps its shapes in order', () => {
    const result = validateGlyphSource(svg('<rect class="s" x="3" y="3" width="18" height="18" rx="2"/>\n  <path class="pk" stroke-width="3" transform="rotate(90 12 12)" d="M6 12h12"/>\n  <path class="p" fill-rule="evenodd" d="M1 1z"/>'))

    expect(result.problems).toEqual([])
    expect(result.nodes).toEqual([
      { tag: 'rect', layer: 's', attributes: { x: '3', y: '3', width: '18', height: '18', rx: '2' } },
      { tag: 'path', layer: 'pk', attributes: { 'stroke-width': '3', 'transform': 'rotate(90 12 12)', 'd': 'M6 12h12' } },
      { tag: 'path', layer: 'p', attributes: { 'fill-rule': 'evenodd', 'd': 'M1 1z' } },
    ])
  })

  it('rejects a root with other attributes', () => {
    expect(validateGlyphSource('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path class="p" d="M1 1"/></svg>').problems)
      .toEqual([`the root must be exactly ${GLYPH_ROOT}`])
  })

  it('rejects another view box', () => {
    expect(validateGlyphSource('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"></svg>').problems).toHaveLength(1)
  })

  it('rejects elements other than path, circle, ellipse and rect', () => {
    expect(validateGlyphSource(svg('<line class="pk" stroke-width="3" x1="1" y1="1" x2="2" y2="2"/>')).problems)
      .toContain('<line> is not allowed: use path, circle, ellipse or rect')
    expect(validateGlyphSource(svg('<g><path class="p" d="M1 1"/></g>')).problems).toContain('unexpected content: <g></g>')
  })

  it('rejects a missing or unknown class', () => {
    const { problems } = validateGlyphSource(svg('<path d="M1 1"/><circle class="x" cx="1" cy="1" r="1"/>'))

    expect(problems).toEqual(['<path> has no class: use p, pk, s or sk', '<circle> has class="x": use p, pk, s or sk'])
  })

  it('allows stroke-width on bars only, at 2 or more', () => {
    expect(validateGlyphSource(svg('<path class="p" stroke-width="3" d="M1 1"/>')).problems)
      .toEqual(['<path> has stroke-width, but only a pk or sk bar may have it'])
    expect(validateGlyphSource(svg('<path class="sk" stroke-width="1.5" d="M1 1"/>')).problems)
      .toEqual(['<path> has stroke-width="1.5": use a number of at least 2'])
    expect(validateGlyphSource(svg('<path class="pk" d="M1 1"/>')).problems).toEqual(['<path> is a pk bar without stroke-width'])
  })

  it('allows only rotate(a 12 12) transforms', () => {
    expect(validateGlyphSource(svg('<path class="p" transform="rotate(-45 12 12)" d="M1 1"/>')).problems).toEqual([])
    expect(validateGlyphSource(svg('<path class="p" transform="translate(1 1)" d="M1 1"/>')).problems)
      .toEqual(['<path> has transform="translate(1 1)": only "rotate(a 12 12)" is allowed'])
    expect(validateGlyphSource(svg('<path class="p" transform="rotate(45)" d="M1 1"/>')).problems).toHaveLength(1)
  })

  it('rejects style, fill, stroke and opacity attributes', () => {
    const { problems } = validateGlyphSource(svg('<path class="p" style="x" fill="red" stroke="red" opacity=".5" d="M1 1"/>'))

    expect(problems).toHaveLength(4)
    expect(problems[0]).toContain('style')
    expect(problems[3]).toContain('opacity')
  })

  it('allows fill-rule evenodd only', () => {
    expect(validateGlyphSource(svg('<path class="p" fill-rule="nonzero" d="M1 1"/>')).problems)
      .toEqual(['<path> has fill-rule="nonzero": only "evenodd" is allowed'])
  })

  it('rejects text and comments between shapes', () => {
    expect(validateGlyphSource(svg('<!-- note --><path class="p" d="M1 1"/>')).problems).toEqual(['unexpected content: <!-- note -->'])
  })

  it('rejects an empty icon', () => {
    expect(validateGlyphSource(svg('')).problems).toEqual(['the icon has no shapes'])
  })
})

describe('validateGlyphNames', () => {
  it('accepts kebab-case names that are unique', () => {
    expect(validateGlyphNames([{ category: 'arrows', name: 'arrow-right' }, { category: 'files', name: 'file-2' }])).toEqual([])
  })

  it('rejects names that are not kebab-case', () => {
    expect(validateGlyphNames([{ category: 'arrows', name: 'ArrowRight' }, { category: 'arrows', name: '2-up' }, { category: 'Bad_Cat', name: 'x' }]))
      .toHaveLength(3)
  })

  it('rejects a name used in two categories', () => {
    expect(validateGlyphNames([{ category: 'status', name: 'bell' }, { category: 'communication', name: 'bell' }]))
      .toEqual(['communication/bell: the name is already used in status'])
  })

  it('rejects two names with one component name', () => {
    expect(validateGlyphNames([{ category: 'files', name: 'file-2' }, { category: 'files', name: 'file2' }]))
      .toEqual(['files/file2: the component File2Icon is already used by file-2'])
  })
})
