/** A shape element that an icon source may hold. */
export type GlyphTag = 'path' | 'circle' | 'ellipse' | 'rect'

/** A colour layer: `p` primary fill, `pk` primary bar, `s` secondary fill, `sk` secondary bar. */
export type GlyphLayer = 'p' | 'pk' | 's' | 'sk'

/** One shape of an icon source, as the SVG file writes it. */
export interface SourceNode {
  /** The element name. */
  tag:        GlyphTag
  /** The layer that the `class` attribute names. */
  layer:      GlyphLayer
  /** The other attributes, with their SVG names and text values. */
  attributes: Record<string, string>
}

/** The result of the check of one icon source. */
export interface GlyphSourceCheck {
  /** The shapes of the icon, in drawing order. Empty when the root is wrong. */
  nodes:    SourceNode[]
  /** Each rule that the source breaks, in plain words. Empty when the source is valid. */
  problems: string[]
}

/** The place of an icon source: `svg/<category>/<name>.svg`. */
export interface GlyphSourceFile {
  /** The folder under `svg`. */
  category: string
  /** The file name without `.svg`. */
  name:     string
}
