/** The motion of a {@link Presence}. */
export type PresenceAnimation = 'fade' | 'scale' | 'drop' | 'expand'

/**
 * The enter and exit classes of each {@link PresenceAnimation}: `fade` fades, `scale` grows from 85 % while it
 * fades (a stronger zoom than popovers, so it shows on small boxes), `drop` falls 6 px into place while it fades
 * (like the navigation menu), `expand` grows to its own height while it fades, so the content under it slides (like
 * a field added to a form). Reduced motion keeps only the fade.
 */
export const presenceClassName: Record<PresenceAnimation, string> = {
  fade:   'data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out',
  scale:  'data-[state=open]:animate-presence-scale-in data-[state=closed]:animate-presence-scale-out motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out',
  drop:   'data-[state=open]:animate-drop-in data-[state=closed]:animate-drop-out motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out',
  expand: 'data-[state=open]:animate-expand-in data-[state=closed]:animate-expand-out motion-reduce:data-[state=open]:animate-fade-in motion-reduce:data-[state=closed]:animate-fade-out',
}
