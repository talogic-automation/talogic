import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

/** Props of {@link ButtonGroup}. */
export interface ButtonGroupProps extends ComponentProps<'div'> {
  /** The direction of the buttons. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  /** The accessible name of the group, such as "Text alignment". */
  label?:       string
}

/**
 * The attached buttons of a {@link ButtonGroup}: each button after the first moves back 1 px, so neighbours share
 * one border, and only the outer corners stay round. Logical properties keep this right in a right-to-left page.
 */
const attachedClassName = {
  horizontal: [
    'flex-row',
    '[&>*:not(:first-child)]:-ms-px [&>*:not(:first-child)]:rounded-s-none',
    '[&>*:not(:last-child)]:rounded-e-none',
  ],
  vertical: [
    'flex-col',
    '[&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none',
    '[&>*:not(:last-child)]:rounded-b-none',
  ],
} as const

/**
 * A row (or column) of buttons joined edge to edge, such as a set of view switches or a toolbar segment.
 * The focused button comes to the front, so its focus mark shows over its neighbours.
 *
 * @param props - `orientation`, `label`, the buttons as children, and any `div` props.
 * @returns The group.
 */
export function ButtonGroup ({ orientation = 'horizontal', label, className, ...props }: ButtonGroupProps) {
  return (
    <div
      role='group'
      aria-label={label}
      data-slot='button-group'
      data-orientation={orientation}
      className={cn('inline-flex isolate [&>*]:focus-visible:z-10', attachedClassName[orientation], className)}
      {...props}
    />
  )
}
