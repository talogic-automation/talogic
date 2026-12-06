import { VisuallyHidden as VisuallyHiddenPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'

/**
 * Hides content from the screen but keeps it for screen readers. Use it to name an icon-only control, to add context
 * that sighted people get from the layout ("Step 2 of 4"), or to give a dialog a title it does not show. Do not use
 * it to hide content from everyone: use `hidden` for that.
 *
 * @param props - Radix VisuallyHidden props, such as `asChild`.
 * @returns The hidden content.
 */
export function VisuallyHidden (props: ComponentProps<typeof VisuallyHiddenPrimitive.Root>) {
  return <VisuallyHiddenPrimitive.Root data-slot='visually-hidden' {...props} />
}
