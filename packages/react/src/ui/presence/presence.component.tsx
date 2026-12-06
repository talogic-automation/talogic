import { type ComponentProps, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { type PresenceAnimation, presenceClassName } from './presence.recipe'

/** Props of {@link Presence}. */
export interface PresenceProps extends ComponentProps<'div'> {
  /** Shows the content when true. When it turns false, the exit animation plays before the content goes. */
  present:         boolean
  /** The motion: `fade` (default), `scale`, `drop` or `expand`. */
  animation?:      PresenceAnimation
  /** Removes the content from the DOM after the exit animation. Default true. When false, it is hidden instead. */
  unmountOnExit?:  boolean
  /**
   * Plays the enter animation when the box is present on its first render. Default true. Set false for content that
   * was there before the user acted, such as the rows of a list when the page loads: only a later enter animates.
   */
  initial?:        boolean
  /** Called when the box has left: after its exit animation, or at once when it has none. */
  onExitComplete?: () => void
}

/**
 * Shows and hides a box with an enter and an exit animation, like Chakra's Presence. When `present` turns true the
 * box mounts and plays its enter animation. When `present` turns false it plays the exit animation, and only then
 * leaves the DOM (or hides, with `unmountOnExit={false}`). Use it for content that appears in place, such as a
 * notice, a details panel or a filter row. For the items of a list, use {@link PresenceGroup}. Overlays (dialogs,
 * popovers, menus) already animate themselves.
 *
 * @param props - `present`, `animation`, `unmountOnExit`, `initial`, `onExitComplete` and any `div` props.
 * @returns The animated box, or nothing once it has left.
 */
export function Presence ({ present, animation = 'fade', unmountOnExit = true, initial = true, onExitComplete, className, style, onAnimationEnd, ...props }: PresenceProps) {
  const [mounted, setMounted] = useState(present)
  const [skipEnter, setSkipEnter] = useState(present && !initial)
  const boxRef = useRef<HTMLDivElement>(null)

  if (present && !mounted) setMounted(true)
  if (!present && skipEnter) setSkipEnter(false)

  function leave (): void {
    setMounted(false)
    onExitComplete?.()
  }

  // `expand` grows to the content's height and shrinks from it: the keyframes read that height from a variable.
  useLayoutEffect(() => {
    const box = boxRef.current
    if (animation === 'expand' && box) box.style.setProperty('--presence-height', `${box.scrollHeight}px`)
  }, [animation, present, mounted])

  // With no exit animation to wait for (none set, no stylesheet as in jsdom, or the box is not rendered), leave at once.
  useLayoutEffect(() => {
    if (present || !mounted) return
    const box = boxRef.current
    if (!box || !hasAnimation(getComputedStyle(box))) leave()
  }, [present, mounted]) // eslint-disable-line react-hooks/exhaustive-deps -- leave only reports the change.

  if (!mounted && unmountOnExit) return null

  return (
    <div
      ref={boxRef}
      data-slot='presence'
      data-state={present ? 'open' : 'closed'}
      hidden={!present && !mounted}
      className={cn(presenceClassName[animation], className)}
      style={skipEnter ? { ...style, animationName: 'none' } : style}
      onAnimationEnd={(event) => {
        onAnimationEnd?.(event)
        if (!present && event.target === event.currentTarget) leave()
      }}
      {...props}
    />
  )
}

/**
 * Whether a style runs an animation that will end with an `animationend` event.
 *
 * @param style - The computed style of the box.
 * @returns False for no animation name (`none`, or empty without a stylesheet) or animations that last no time.
 */
function hasAnimation (style: CSSStyleDeclaration): boolean {
  const names = style.animationName.split(',').map((name) => name.trim())
  const durations = style.animationDuration.split(',').map((duration) => Number(duration.trim().replace(/s$/, '')) || 0)

  return names.some((name) => name !== '' && name !== 'none') && durations.some((duration) => duration > 0)
}
