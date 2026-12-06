import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

/** A width of a {@link Container}. */
export type ContainerSize = 'narrow' | 'default' | 'wide' | 'full'

const sizeClassName: Record<ContainerSize, string> = {
  narrow:  'max-w-3xl',
  default: 'max-w-6xl',
  wide:    'max-w-7xl',
  full:    'max-w-none',
}

/** Props of {@link Container}. */
export interface ContainerProps extends ComponentProps<'div'> {
  /** The maximum width: `narrow` for reading and forms, `default` for pages, `wide` for dashboards, `full` for none. */
  size?:    ContainerSize
  /** Renders the child element, such as `main` or `section`, in place of a `div`. */
  asChild?: boolean
}

/**
 * Centres the content of a page at one maximum width, with inline gutters that grow with the screen.
 *
 * @param props - `size`, `asChild` and any `div` props.
 * @returns The container.
 */
export function Container ({ size = 'default', asChild = false, className, ...props }: ContainerProps) {
  const Component = asChild ? Slot.Root : 'div'

  return <Component data-slot='container' data-size={size} className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', sizeClassName[size], className)} {...props} />
}
