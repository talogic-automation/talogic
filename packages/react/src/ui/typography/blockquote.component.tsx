import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

/**
 * A quotation, set off by a brand line at its start edge.
 *
 * @param props - Any `blockquote` props, such as `cite`.
 * @returns The quotation.
 */
export function Blockquote ({ className, ...props }: ComponentProps<'blockquote'>) {
  return <blockquote data-slot='blockquote' className={cn('m-0 border-s-2 border-brand ps-4 text-muted-foreground italic', className)} {...props} />
}
