import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

/**
 * The classes that join the children of an {@link InputGroup} into one control. Only the outer corners stay
 * round, neighbours share one border, and the focused child comes to the front so its ring shows on all sides.
 * The selectors also reach the input inside an input frame (an {@link Input} with an icon).
 */
const groupClassName = [
  // Layout: one row, each child as high as the control.
  'flex w-full items-stretch [&>*]:relative',
  // Shared border: each child after the first moves back over the border of the child before it.
  '[&>*:not(:first-child)]:-ms-px',
  // Corners: only the start of the first child and the end of the last child stay round.
  '[&>*:not(:first-child)]:rounded-s-none [&>*:not(:first-child)_[data-slot=input]]:rounded-s-none',
  '[&>*:not(:last-child)]:rounded-e-none [&>*:not(:last-child)_[data-slot=input]]:rounded-e-none',
  // States: the focused child is on top, so its ring is not under a neighbour.
  '[&>*:focus-within]:z-10 [&>*:focus-visible]:z-10',
].join(' ')

/**
 * Joins an {@link Input} with text add-ons and buttons into one control, such as `https://` before a domain, a
 * `kg` unit after a weight or a Copy button after a key. The group has no label: label the input.
 *
 * @param props - Any `div` props. Put an {@link Input}, {@link InputAddon} and `Button` elements inside.
 * @returns The group.
 */
export function InputGroup ({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot='input-group' className={cn(groupClassName, className)} {...props} />
}

/**
 * A text add-on of an {@link InputGroup}, such as a protocol or a unit. It is not interactive.
 *
 * @param props - Any `span` props.
 * @returns The add-on.
 */
export function InputAddon ({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot='input-addon'
      className={cn(
        'inline-flex h-(--control-h) shrink-0 items-center whitespace-nowrap rounded-md border border-input bg-muted px-3',
        'text-(length:--control-fs) text-muted-foreground [&_svg]:size-4',
        className,
      )}
      {...props}
    />
  )
}
