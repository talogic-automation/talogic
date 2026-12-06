import { Eye, EyeOff } from 'lucide-react'
import { type ComponentProps, useState } from 'react'
import { buttonVariants } from '../button'
import { cn } from '../../class-names'
import { controlClassName } from './control.recipe'
import { useFieldControl } from './field-control.hook'

/** Props of {@link PasswordInput}. */
export interface PasswordInputProps extends Omit<ComponentProps<'input'>, 'type'> {
  /** The accessible name of the button while the password is hidden. Default "Show password". */
  showLabel?: string
  /** The accessible name of the button while the password shows. Default "Hide password". */
  hideLabel?: string
}

/**
 * A password field with a button that shows and hides what was typed. Inside a {@link Field} it takes the field's
 * id, description and invalid state. Pair it with {@link PasswordStrength} where people choose a new password.
 *
 * @param props - The button labels and any `input` props.
 * @returns The input with its show button.
 */
export function PasswordInput ({ showLabel = 'Show password', hideLabel = 'Hide password', className, disabled, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const control = useFieldControl(props)

  return (
    <span data-slot='password-input' className='relative flex w-full items-center'>
      <input
        type={visible ? 'text' : 'password'}
        disabled={disabled}
        className={cn(controlClassName, 'h-(--control-h) ps-3 pe-(--control-h)', className)}
        {...props}
        {...control}
      />
      <button
        type='button'
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        disabled={disabled}
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'absolute end-0.5 top-1/2 -translate-y-1/2 text-muted-foreground')}
        onClick={() => { setVisible((shown) => !shown) }}
      >
        {visible ? <EyeOff /> : <Eye />}
      </button>
    </span>
  )
}
