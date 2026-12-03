import { createElement, useId, type ReactElement } from 'react'
import { toComponentName } from '../glyph-source/index.ts'
import type { GlyphIconProps, GlyphNode, IconComponent, IconProps } from './icon.contract.ts'
import { ICON_TONES, type ToneColours } from './icon-tone.style.ts'

const BAR_PAINT = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'miter', strokeMiterlimit: 8 } as const

/**
 * Draws one shape with the colour of its layer.
 *
 * @param node - The shape.
 * @param index - The position of the shape, used as its key.
 * @param colours - The colours of the tone.
 * @returns The SVG element.
 */
function renderNode ([tag, layer, attributes]: GlyphNode, index: number, colours: ToneColours): ReactElement {
  const colour = layer.startsWith('p') ? colours.primary : colours.secondary
  const paint = layer.endsWith('k') ? { ...BAR_PAINT, stroke: colour } : { fill: colour }

  return createElement(tag, { key: index, ...attributes, ...paint })
}

/**
 * The base icon: draws duotone shapes in a 24 by 24 view box. The colours are inline attributes with CSS variable
 * fallbacks, so the icon needs no stylesheet.
 *
 * @param props - The shapes, the size, the tone, the title and any other SVG props.
 * @returns The SVG element.
 */
export function Icon ({ nodes, size = 24, tone = 'brand', title, ...props }: GlyphIconProps): ReactElement {
  const titleId = useId()
  const named = title !== undefined && title !== ''
  const colours = ICON_TONES[tone]

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      width={size}
      height={size}
      {...(named ? { 'role': 'img', 'aria-labelledby': titleId } : { 'aria-hidden': true, 'focusable': 'false' })}
      {...props}
    >
      {named ? <title id={titleId}>{title}</title> : null}
      {nodes.map((node, index) => renderNode(node, index, colours))}
    </svg>
  )
}

/**
 * Makes a component for one icon.
 *
 * @param name - The kebab-case icon name. It gives the display name, for example `ArrowRightIcon`.
 * @param nodes - The shapes of the icon.
 * @returns The icon component. It takes the {@link IconProps}.
 */
// eslint-disable-next-line react-refresh/only-export-components -- the factory of the icon components, beside the base icon it wraps.
export function createIcon (name: string, nodes: readonly GlyphNode[]): IconComponent {
  const NamedIcon = (props: IconProps): ReactElement => <Icon {...props} nodes={nodes} />
  NamedIcon.displayName = toComponentName(name)

  return NamedIcon
}
