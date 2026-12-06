import { cva, type VariantProps } from 'class-variance-authority'

/**
 * The Link recipe. Every variant has the focus ring. An inline link in running text keeps its underline, so people
 * do not need colour alone to find it.
 */
export const linkVariants = cva(
  [
    // Shape and focus
    'inline-flex items-baseline gap-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring',
    // Motion
    'transition-colors duration-150 motion-reduce:transition-none',
    // The external-link icon
    '[&_svg]:size-[0.85em] [&_svg]:shrink-0 [&_svg]:self-center',
  ],
  {
    variants: {
      variant: {
        inline:     'text-brand-text underline decoration-brand/40 underline-offset-[3px] hover:decoration-current',
        standalone: 'font-medium text-brand-text no-underline hover:underline hover:underline-offset-[3px]',
        muted:      'text-muted-foreground underline decoration-border underline-offset-[3px] hover:text-foreground',
      },
    },
    defaultVariants: { variant: 'inline' },
  },
)

/** The variant option of {@link linkVariants}. */
export type LinkVariants = VariantProps<typeof linkVariants>
