/** The motion of a {@link Presence}. */
export type PresenceAnimation = 'fade' | 'scale' | 'drop' | 'expand'

/**
 * The enter and exit classes of each {@link PresenceAnimation}: `fade` fades, `scale` grows from 85 % while it
 * fades (a stronger zoom than popovers, so it shows on small boxes), `drop` falls 6 px into place while it fades
 * (like the navigation menu), `expand` grows to its own height while it fades, so the content under it slides (like
 * a field added to a form). `fade` and `scale` also come into focus from an 8 px blur. Each motion eases in and
 * out and lasts 300 ms, slower than an overlay, so people see the content change. Reduced motion keeps only the fade.
 */
export const presenceClassName: Record<PresenceAnimation, string> = {
  fade:   'data-[state=open]:animate-presence-fade-in data-[state=closed]:animate-presence-fade-out',
  scale:  'data-[state=open]:animate-presence-scale-in data-[state=closed]:animate-presence-scale-out motion-reduce:data-[state=open]:animate-presence-fade-in motion-reduce:data-[state=closed]:animate-presence-fade-out',
  drop:   'data-[state=open]:animate-presence-drop-in data-[state=closed]:animate-presence-drop-out motion-reduce:data-[state=open]:animate-presence-fade-in motion-reduce:data-[state=closed]:animate-presence-fade-out',
  expand: 'data-[state=open]:animate-presence-expand-in data-[state=closed]:animate-presence-expand-out motion-reduce:data-[state=open]:animate-presence-fade-in motion-reduce:data-[state=closed]:animate-presence-fade-out',
}
