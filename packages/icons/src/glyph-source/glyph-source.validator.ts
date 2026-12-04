import type { GlyphLayer, GlyphSourceCheck, GlyphSourceFile, GlyphTag, SourceNode } from './glyph-source.contract.ts'
import { toComponentName } from './glyph-name.mapper.ts'

/** The only root element that STYLE.md allows. */
export const GLYPH_ROOT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'

const GEOMETRY: Record<GlyphTag, readonly string[]> = {
  path:    ['d'],
  circle:  ['cx', 'cy', 'r'],
  ellipse: ['cx', 'cy', 'rx', 'ry'],
  rect:    ['x', 'y', 'width', 'height', 'rx', 'ry'],
}
const LAYERS: ReadonlySet<string> = new Set(['p', 'pk', 's', 'sk'])
const BARS: ReadonlySet<string> = new Set(['pk', 'sk'])
const ELEMENT = /<([a-z][\w:-]*)((?:\s+[\w:-]+\s*=\s*"[^"]*")*)\s*(?:\/>|>\s*<\/\1\s*>)/gi
const ATTRIBUTE = /([\w:-]+)\s*=\s*"([^"]*)"/g
const ROTATE = /^rotate\(-?\d+(?:\.\d+)? 12 12\)$/
const NUMBER = /^\d+(?:\.\d+)?$/
const KEBAB = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const MIN_BAR = 2

/**
 * Checks the shape of one attribute against STYLE.md.
 *
 * @param tag - The element that holds the attribute.
 * @param layer - The layer of the element, or `undefined` when its class is wrong.
 * @param name - The attribute name.
 * @param value - The attribute value.
 * @returns The problem, or `undefined` when the attribute is valid.
 */
function attributeProblem (tag: GlyphTag, layer: string | undefined, name: string, value: string): string | undefined {
  if (GEOMETRY[tag].includes(name)) return undefined
  switch (name) {
    case 'stroke-width': {
      if (layer === undefined || !BARS.has(layer)) return `<${tag}> has stroke-width, but only a pk or sk bar may have it`
      if (!NUMBER.test(value) || Number(value) < MIN_BAR) return `<${tag}> has stroke-width="${value}": use a number of at least ${String(MIN_BAR)}`

      return undefined
    }
    case 'fill-rule': {
      return value === 'evenodd' ? undefined : `<${tag}> has fill-rule="${value}": only "evenodd" is allowed`
    }
    case 'transform': {
      return ROTATE.test(value) ? undefined : `<${tag}> has transform="${value}": only "rotate(a 12 12)" is allowed`
    }
    default: {
      return `<${tag}> has the attribute ${name}, which is not allowed (layers set the colours, geometry and class only)`
    }
  }
}

/**
 * Checks one shape element against STYLE.md.
 *
 * @param tag - The element name.
 * @param attributeText - The attribute text of the element.
 * @param problems - The list that receives each problem.
 * @returns The shape, or `undefined` when the element or its class is not allowed.
 */
function checkElement (tag: string, attributeText: string, problems: string[]): SourceNode | undefined {
  if (!Object.hasOwn(GEOMETRY, tag)) {
    problems.push(`<${tag}> is not allowed: use path, circle, ellipse or rect`)

    return undefined
  }
  const glyphTag = tag as GlyphTag
  const attributes: Record<string, string> = {}
  for (const [, name = '', value = ''] of attributeText.matchAll(ATTRIBUTE)) attributes[name] = value
  const { class: layer, ...rest } = attributes
  const validLayer = layer !== undefined && LAYERS.has(layer)
  if (layer === undefined) problems.push(`<${tag}> has no class: use p, pk, s or sk`)
  else if (!validLayer) problems.push(`<${tag}> has class="${layer}": use p, pk, s or sk`)
  for (const [name, value] of Object.entries(rest)) {
    const problem = attributeProblem(glyphTag, validLayer ? layer : undefined, name, value)
    if (problem !== undefined) problems.push(problem)
  }
  if (validLayer && BARS.has(layer) && rest['stroke-width'] === undefined) problems.push(`<${tag}> is a ${layer} bar without stroke-width`)

  return validLayer ? { tag: glyphTag, layer: layer as GlyphLayer, attributes: rest } : undefined
}

/**
 * Checks the text of one icon source against the source file rules of STYLE.md: the exact root, the allowed
 * elements, the layer classes, stroke-width on bars only, rotate transforms only and no colour attributes.
 *
 * @param text - The text of the SVG file.
 * @returns The shapes of the icon and every problem found.
 */
export function validateGlyphSource (text: string): GlyphSourceCheck {
  const source = text.trim()
  if (!source.startsWith(GLYPH_ROOT) || !source.endsWith('</svg>')) {
    return { nodes: [], problems: [`the root must be exactly ${GLYPH_ROOT}`] }
  }
  const body = source.slice(GLYPH_ROOT.length, -'</svg>'.length)
  const problems: string[] = []
  const nodes: SourceNode[] = []
  for (const [, tag = '', attributeText = ''] of body.matchAll(ELEMENT)) {
    const node = checkElement(tag, attributeText, problems)
    if (node !== undefined) nodes.push(node)
  }
  const rest = body.replaceAll(ELEMENT, '').trim()
  if (rest !== '') problems.push(`unexpected content: ${rest.slice(0, 60)}`)
  if (nodes.length === 0 && problems.length === 0) problems.push('the icon has no shapes')

  return { nodes, problems }
}

/**
 * Checks the names of all icon sources: kebab-case categories and names, each name in one category only, and
 * one component name per icon.
 *
 * @param files - The place of every icon source.
 * @returns Every problem found. Empty when the names are valid.
 */
export function validateGlyphNames (files: readonly GlyphSourceFile[]): string[] {
  const problems: string[] = []
  const categories = new Map<string, string>()
  const components = new Map<string, string>()
  for (const { category, name } of files) {
    if (!KEBAB.test(category)) problems.push(`the category ${category} is not kebab-case`)
    if (!KEBAB.test(name)) {
      problems.push(`${category}/${name}: the name is not kebab-case (lower-case words joined by -, starting with a letter)`)
      continue
    }
    const first = categories.get(name)
    if (first === undefined) categories.set(name, category)
    else problems.push(`${category}/${name}: the name is already used in ${first}`)
    const component = toComponentName(name)
    const owner = components.get(component)
    if (owner === undefined) components.set(component, name)
    else if (owner !== name) problems.push(`${category}/${name}: the component ${component} is already used by ${owner}`)
  }

  return problems
}
