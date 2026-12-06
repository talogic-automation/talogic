import { ExternalLink } from 'lucide-react'
import { Slot, VisuallyHidden } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '../../class-names'
import { type LinkVariants, linkVariants } from './link.recipe'

/** Props of {@link Link}. */
export interface LinkProps extends ComponentProps<'a'>, LinkVariants {
  /** Renders the child, such as a router link, with the link styles. */
  asChild?:       boolean
  /** Opens the link in a new tab, with a safe `rel`, an icon and a hidden note for screen readers. */
  external?:      boolean
  /** The hidden note of an external link. Default `(opens in a new tab)`. */
  externalLabel?: string
}

/**
 * A styled link with a focus ring. Use `inline` in running text, `standalone` for a link on its own line, and
 * `muted` for links of low importance, such as in a footer.
 *
 * @param props - `variant`, `asChild`, `external`, `externalLabel` and any `a` props.
 * @returns The link.
 */
export function Link ({ variant, asChild = false, external = false, externalLabel = '(opens in a new tab)', className, children, ...props }: LinkProps) {
  const Component = asChild ? Slot.Root : 'a'
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <Component data-slot='link' className={cn(linkVariants({ variant }), className)} {...externalProps} {...props}>
      <Slot.Slottable>{children}</Slot.Slottable>
      {external && <><ExternalLink aria-hidden='true' /><VisuallyHidden.Root>{externalLabel}</VisuallyHidden.Root></>}
    </Component>
  )
}
