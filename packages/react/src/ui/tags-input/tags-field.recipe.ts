/**
 * The field that holds tags and a text input: the look of a text control, a height that grows as tags wrap, and
 * the focus ring on the whole field while its input has focus.
 */
export const tagsFieldClassName = [
  'flex min-h-(--control-h) w-full min-w-0 cursor-text flex-wrap items-center gap-1 rounded-md border border-input bg-background px-1.5 py-1 shadow-xs',
  'text-(length:--control-fs) text-foreground transition-[border-color,box-shadow]',
  'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/25',
  'has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-destructive/20',
  'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
].join(' ')

/** The text input inside {@link tagsFieldClassName}: no frame of its own, and it takes the rest of the line. */
export const tagsFieldInputClassName = 'h-6 min-w-16 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed'
