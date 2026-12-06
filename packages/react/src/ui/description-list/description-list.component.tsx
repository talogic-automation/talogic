import { type ComponentProps, createContext, type ReactNode, use } from 'react'
import { cn } from '../../class-names'

/** How a {@link DescriptionList} places each term and its description. */
export type DescriptionListOrientation = 'horizontal' | 'vertical'

const OrientationContext = createContext<DescriptionListOrientation>('horizontal')

/** Props of {@link DescriptionList}. */
export interface DescriptionListProps extends ComponentProps<'dl'> {
  /** `horizontal` puts the term beside its description, in two columns. `vertical` puts it above. Default `horizontal`. */
  orientation?: DescriptionListOrientation
}

/**
 * A list of terms and their descriptions, such as the details of a record in a panel. Put
 * {@link DescriptionItem} elements in it.
 *
 * @param props - `orientation` and any `dl` props.
 * @returns The description list.
 */
export function DescriptionList ({ orientation = 'horizontal', className, ...props }: DescriptionListProps) {
  return (
    <OrientationContext value={orientation}>
      <dl data-slot='description-list' data-orientation={orientation} className={cn('m-0 flex flex-col gap-3 text-sm', className)} {...props} />
    </OrientationContext>
  )
}

/** Props of {@link DescriptionItem}. */
export interface DescriptionItemProps extends ComponentProps<'div'> {
  /** The term, such as "Status". */
  term:     ReactNode
  /** The description of the term. */
  children: ReactNode
}

/**
 * One term and its description in a {@link DescriptionList}.
 *
 * @param props - The `term`, the description as children, and any `div` props.
 * @returns The term and its description.
 */
export function DescriptionItem ({ term, children, className, ...props }: DescriptionItemProps) {
  const orientation = use(OrientationContext)

  return (
    <div
      data-slot='description-item'
      className={cn(orientation === 'horizontal' ? 'grid grid-cols-[minmax(7rem,1fr)_2fr] items-baseline gap-3' : 'flex flex-col gap-0.5', className)}
      {...props}
    >
      <dt className='text-muted-foreground'>{term}</dt>
      <dd className='m-0 min-w-0 text-foreground'>{children}</dd>
    </div>
  )
}
