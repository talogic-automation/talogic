import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../../class-names'
import { type HeadingSize, headingVariants } from './typography.recipe'

/** The level of a {@link Heading}: 1 to 6, as in `h1` to `h6`. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

/** Props of {@link Heading}. */
export interface HeadingProps extends ComponentProps<'h2'> {
  /** The level in the document outline. It picks the element. Default 2. */
  level?:   HeadingLevel
  /** The look. Default: the size of the level (levels 4 to 6 use `h4`). */
  size?:    HeadingSize
  /** Renders the child element with the heading styles, for example a link inside a card title. */
  asChild?: boolean
}

const ELEMENT = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h5', 6: 'h6' } as const
const SIZE_FOR_LEVEL: Record<HeadingLevel, HeadingSize> = { 1: 'h1', 2: 'h2', 3: 'h3', 4: 'h4', 5: 'h4', 6: 'h4' }

/**
 * A heading on the type scale. Pick `level` for the outline and `size` for the look, so a small card title can
 * still be an `h2`.
 *
 * @param props - `level`, `size`, `asChild` and any heading props.
 * @returns The heading.
 */
export function Heading ({ level = 2, size, asChild = false, className, ...props }: HeadingProps) {
  const Component = asChild ? Slot.Root : ELEMENT[level]

  return <Component data-slot='heading' className={cn(headingVariants({ size: size ?? SIZE_FOR_LEVEL[level] }), className)} {...props} />
}
