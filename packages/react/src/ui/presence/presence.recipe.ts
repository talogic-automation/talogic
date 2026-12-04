/** The motion of a {@link Presence}. */
export type PresenceAnimation = 'fade' | 'scale' | 'drop'

/**
 * The enter and exit classes of each {@link PresenceAnimation}: `fade` fades, `scale` grows from 96 % while it
 * fades (like popovers), `drop` falls 6 px into place while it fades (like the navigation menu). Reduced motion
 * keeps only the fade.
 */
export const presenceClassName: Record<PresenceAnimation, string> = {
  fade:  'data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out',
  scale: 'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out',
  drop:  'data-[state=open]:animate-drop-in data-[state=closed]:animate-drop-out motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out',
}
