import { type ComponentProps, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { type PresenceAnimation, presenceClassName } from './presence.recipe'

/** Props of {@link Presence}. */
export interface PresenceProps extends ComponentProps<'div'> {
  /** Shows the content when true. When it turns false, the exit animation plays before the content goes. */
  present:        boolean
  /** The motion: `fade` (default), `scale` or `drop`. */
  animation?:     PresenceAnimation
  /** Removes the content from the DOM after the exit animation. Default true. When false, it is hidden instead. */
  unmountOnExit?: boolean
}

/**
 * Shows and hides a box with an enter and an exit animation, like Chakra's Presence. When `present` turns true the
 * box mounts and plays its enter animation. When `present` turns false it plays the exit animation, and only then
 * leaves the DOM (or hides, with `unmountOnExit={false}`). Use it for content that appears in place, such as a
 * notice, a details panel or a filter row. Overlays (dialogs, popovers, menus) already animate themselves.
 *
 * @param props - `present`, `animation`, `unmountOnExit` and any `div` props.
 * @returns The animated box, or nothing once it has left.
 */
export function Presence ({ present, animation = 'fade', unmountOnExit = true, className, onAnimationEnd, ...props }: PresenceProps) {
  const [mounted, setMounted] = useState(present)
  const boxRef = useRef<HTMLDivElement>(null)

  if (present && !mounted) setMounted(true)

  // With no exit animation to wait for (none set, or the box is not rendered), leave at once.
  useLayoutEffect(() => {
    if (present || !mounted) return
    const box = boxRef.current
    if (!box || getComputedStyle(box).animationName === 'none') setMounted(false)
  }, [present, mounted])

  if (!mounted && unmountOnExit) return null

  return (
    <div
      ref={boxRef}
      data-slot='presence'
      data-state={present ? 'open' : 'closed'}
      hidden={!present && !mounted}
      className={cn(presenceClassName[animation], className)}
      onAnimationEnd={(event) => {
        onAnimationEnd?.(event)
        if (!present && event.target === event.currentTarget) setMounted(false)
      }}
      {...props}
    />
  )
}
