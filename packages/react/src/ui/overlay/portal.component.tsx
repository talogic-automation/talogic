import { Portal as PortalPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'

/**
 * Renders its children at the end of `document.body`, or in `container`, outside the parent's DOM. Use it for
 * layers that must sit above every other part of the page, such as {@link FileDropOverlay}, so a parent's
 * `overflow`, `transform` or stacking context cannot clip or cover them. React context still flows through it.
 *
 * @param props - `container` (default `document.body`), `asChild` and the content.
 * @returns The content in the portal, or nothing before the first client render.
 */
export function Portal (props: ComponentProps<typeof PortalPrimitive.Root>) {
  return <PortalPrimitive.Root data-slot='portal' {...props} />
}
