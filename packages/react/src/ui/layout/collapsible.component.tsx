import { Collapsible as CollapsiblePrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

/**
 * One panel that shows or hides, such as "Show more" details or advanced settings. Use an Accordion for a list of
 * panels.
 *
 * @param props - Radix Collapsible root props, such as `open`, `defaultOpen` and `onOpenChange`.
 * @returns The collapsible.
 */
export function Collapsible (props: ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot='collapsible' {...props} />
}

/**
 * The button that opens and closes a {@link Collapsible}. Use `asChild` to put the behaviour on your own button.
 *
 * @param props - Radix Collapsible trigger props.
 * @returns The trigger.
 */
export function CollapsibleTrigger (props: ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  return <CollapsiblePrimitive.Trigger data-slot='collapsible-trigger' {...props} />
}

/**
 * The panel of a {@link Collapsible}. It uncovers to its own height while it fades in, and covers again on close,
 * with the Accordion motion. Reduced motion turns the motion off.
 *
 * @param props - Radix Collapsible content props.
 * @returns The panel.
 */
export function CollapsibleContent ({ className, ...props }: ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return (
    <CollapsiblePrimitive.Content
      data-slot='collapsible-content'
      className={cn(
        // The Accordion keyframes read the Accordion height variable, so the panel gives them its own height.
        'overflow-hidden [--radix-accordion-content-height:var(--radix-collapsible-content-height)]',
        'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none',
        className,
      )}
      {...props}
    />
  )
}
