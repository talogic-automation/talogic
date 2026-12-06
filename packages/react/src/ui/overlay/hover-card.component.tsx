import { HoverCard as HoverCardPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../../class-names'
import { floatingMotionClassName } from './overlay.recipe'

/**
 * The HoverCard root (Radix): a preview card that opens when a pointer rests on its trigger, such as a person's
 * profile on their name. Keyboard focus opens it too. Put only extra information in it: touch screens cannot hover,
 * so the trigger must work without the card.
 */
export const HoverCard = HoverCardPrimitive.Root

/** The element that opens a {@link HoverCard}, usually a link. */
export const HoverCardTrigger = HoverCardPrimitive.Trigger

/**
 * The floating card of a {@link HoverCard}: the same surface and motion as a popover.
 *
 * @param props - Radix HoverCard content props.
 * @returns The card in a portal.
 */
export function HoverCardContent ({ className, align = 'center', sideOffset = 6, ...props }: ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        data-slot='hover-card-content'
        align={align}
        sideOffset={sideOffset}
        className={cn('z-50 w-72 origin-(--radix-hover-card-content-transform-origin) rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none', floatingMotionClassName, className)}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}
