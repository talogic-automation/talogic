import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../class-names'
import { controlClassName } from './control.recipe'
import { useFieldControl } from './field-control.hook'

/** Props of {@link Input}. */
export interface InputProps extends ComponentProps<'input'> {
  /** An icon inside the start of the input, such as a search glass. It is decorative. */
  startIcon?:  ReactNode
  /** An icon inside the end of the input, such as a unit sign. It is decorative. */
  endIcon?:    ReactNode
  /** An interactive element inside the end of the input, such as a clear button. It wins over `endIcon`. */
  endElement?: ReactNode
}

const iconClassName = 'pointer-events-none absolute flex text-muted-foreground [&_svg]:size-4'

/**
 * The shadcn/ui Input. Inside a {@link Field} it takes the field's id, description and invalid state.
 *
 * @param props - `startIcon`, `endIcon`, `endElement` and any `input` props.
 * @returns The input, wrapped when it has an icon or an end element.
 */
export function Input ({ className, startIcon, endIcon, endElement, type = 'text', ...props }: InputProps) {
  const control = useFieldControl(props)
  const end = endElement ?? endIcon
  const input = (
    <input
      data-slot='input'
      type={type}
      className={cn(
        controlClassName,
        'h-(--control-h) px-3 file:border-0 file:bg-transparent file:text-sm file:font-medium',
        startIcon ? 'ps-[34px]' : '',
        // An end element (a button) takes a whole control height, an end icon only the icon width.
        endElement ? 'pe-(--control-h)' : (endIcon ? 'pe-[34px]' : ''),
        className,
      )}
      {...props}
      {...control}
    />
  )
  if (!startIcon && !end) return input

  return (
    <span data-slot='input-frame' className='relative flex w-full items-center'>
      {startIcon && <span aria-hidden='true' className={cn(iconClassName, 'start-[11px]')}>{startIcon}</span>}
      {input}
      {endElement
        ? <span className='absolute end-0.5 flex items-center'>{endElement}</span>
        : endIcon && <span aria-hidden='true' className={cn(iconClassName, 'end-[11px]')}>{endIcon}</span>}
    </span>
  )
}
