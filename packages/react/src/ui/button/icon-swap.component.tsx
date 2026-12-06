import type { ReactNode } from 'react'
import { cn } from '../../class-names'

/** Props of {@link IconSwap}. */
export interface IconSwapProps {
  /** Shows `to` in place of `from` when true. */
  swapped:    boolean
  /** The icon of the first state, such as a copy icon. */
  from:       ReactNode
  /** The icon of the second state, such as a check mark. */
  to:         ReactNode
  className?: string
}

const layerClassName = [
  // Layout: both icons share one grid cell, so the swap does not move a label beside them.
  'col-start-1 row-start-1 flex',
  // Motion: the old icon turns and shrinks out while the new icon turns and grows in. Reduced motion only fades.
  'transition-[opacity,scale,rotate] duration-200 ease-emphasised motion-reduce:transition-opacity',
  'data-[state=hidden]:-rotate-45 data-[state=hidden]:scale-50 data-[state=hidden]:opacity-0',
  'motion-reduce:data-[state=hidden]:rotate-0 motion-reduce:data-[state=hidden]:scale-100',
]

/**
 * Two icons in one place that change with a short turn and scale, such as copy to check or sun to moon. Use it in
 * a button whose icon tells a state. The icons are decorative: give the button its own name.
 *
 * @param props - `swapped`, the `from` and `to` icons, and a `className`.
 * @returns The two stacked icons.
 */
export function IconSwap ({ swapped, from, to, className }: IconSwapProps) {
  return (
    <span aria-hidden='true' data-slot='icon-swap' className={cn('inline-grid place-items-center', className)}>
      <span data-state={swapped ? 'hidden' : 'shown'} className={cn(layerClassName)}>{from}</span>
      <span data-state={swapped ? 'shown' : 'hidden'} className={cn(layerClassName)}>{to}</span>
    </span>
  )
}
