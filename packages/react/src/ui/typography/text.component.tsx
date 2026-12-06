import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../../class-names'
import { LINE_CLAMP_CLASS, type LineClamp, type TextVariants, textVariants } from './typography.recipe'

/** Props of {@link Text}. */
export interface TextProps extends Omit<ComponentProps<'p'>, 'color'>, TextVariants {
  /** The element: `p` for a paragraph (default), `span` inside a line, `div` for a block that holds blocks. */
  as?:        'p' | 'span' | 'div'
  /** Cuts the text after this many lines, with an ellipsis. */
  lineClamp?: LineClamp
  /** Renders the child element with the text styles. */
  asChild?:   boolean
}

/**
 * Body text in the sizes, tones and weights of the system. `truncate` keeps it on one line; `lineClamp` cuts it
 * after some lines.
 *
 * @param props - `size`, `tone`, `weight`, `truncate`, `lineClamp`, `as`, `asChild` and any element props.
 * @returns The text.
 */
export function Text ({ as = 'p', size, tone, weight, truncate, lineClamp, asChild = false, className, ...props }: TextProps) {
  const Component = asChild ? Slot.Root : as

  return <Component data-slot='text' className={cn(textVariants({ size, tone, weight, truncate }), lineClamp && LINE_CLAMP_CLASS[lineClamp], className)} {...props} />
}
