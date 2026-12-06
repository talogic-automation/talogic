import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

/**
 * Inline code, such as a file name or a command, in Fira Code on a muted tint. It scales with the text around it.
 *
 * @param props - Any `code` props.
 * @returns The code.
 */
export function Code ({ className, ...props }: ComponentProps<'code'>) {
  return <code data-slot='code' className={cn('rounded-[5px] bg-muted px-[0.35em] py-[0.1em] font-mono text-[0.875em] text-foreground', className)} {...props} />
}
