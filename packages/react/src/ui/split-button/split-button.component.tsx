import { ChevronDown } from 'lucide-react'
import type { MouseEventHandler, ReactNode } from 'react'
import { Button, ButtonGroup, type ButtonVariants } from '../button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../menu'
import { cn } from '../../class-names'

/** Props of {@link SplitButton}. */
export interface SplitButtonProps extends ButtonVariants {
  /** The text of the main action, such as "Save". */
  label:      ReactNode
  /** Runs the main action. */
  onClick?:   MouseEventHandler<HTMLButtonElement>
  /** The other actions: `DropdownMenuItem` elements and separators. */
  children:   ReactNode
  /** The accessible name of the menu button. Default "More actions". */
  menuLabel?: string
  /** Disables both halves. */
  disabled?:  boolean
  /** Shows a spinner on the main action and disables both halves. */
  loading?:   boolean
  /** The side of the menu that lines up with the button. Default `end`. */
  align?:     'start' | 'center' | 'end'
  className?: string
}

/** The icon size that matches each button size, so both halves have the same height. */
const triggerSize = { 'default': 'icon', 'xs': 'icon-xs', 'sm': 'icon-sm', 'lg': 'icon', 'icon': 'icon', 'icon-sm': 'icon-sm', 'icon-xs': 'icon-xs' } as const

/**
 * A main action with a menu of related actions beside it, such as "Save" with "Save as draft" and "Save a copy".
 * The two halves join into one button. A line in the label colour divides them on filled variants.
 *
 * @param props - `label`, `onClick`, the menu items as children, `menuLabel`, `variant`, `size`, `disabled`, `loading` and `align`.
 * @returns The split button.
 */
export function SplitButton ({ label, onClick, children, menuLabel = 'More actions', variant, size, disabled, loading, align = 'end', className }: SplitButtonProps) {
  const off = Boolean(disabled) || Boolean(loading)

  return (
    <ButtonGroup data-slot='split-button' className={className}>
      <Button variant={variant} size={size} disabled={off} loading={loading} onClick={onClick}>{label}</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant={variant}
            size={triggerSize[size ?? 'default']}
            disabled={off}
            aria-label={menuLabel}
            className={cn(
              variant !== 'outline' && 'border-s-[color-mix(in_oklab,currentColor_25%,transparent)]',
              size === 'lg' && 'size-[calc(var(--control-h)+8px)]',
            )}
          >
            <ChevronDown aria-hidden='true' />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align}>{children}</DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
