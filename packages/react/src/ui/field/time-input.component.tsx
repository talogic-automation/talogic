import { Clock } from 'lucide-react'
import { useRef } from 'react'
import { buttonVariants } from '../button'
import { cn } from '../../class-names'
import { Input, type InputProps } from './input.component'

/** Props of {@link TimeInput}. */
export interface TimeInputProps extends Omit<InputProps, 'type' | 'endIcon' | 'endElement'> {
  /** The accessible name of the clock button that opens the browser's time picker. Default "Choose time". */
  pickerLabel?: string
}

/**
 * A time field on the browser's own time input (`hh:mm`, or `hh:mm:ss` with a `step` below 60). The browser types
 * and validates the time in the user's locale. The clock button opens the browser's picker. Inside a {@link Field}
 * it takes the field's id, description and invalid state.
 *
 * @param props - `pickerLabel`, `step`, `min`, `max` and any other {@link Input} props.
 * @returns The time input.
 */
export function TimeInput ({ pickerLabel = 'Choose time', className, disabled, ...props }: TimeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function openPicker (): void {
    const node = inputRef.current
    if (!node) return
    node.focus()
    try {
      node.showPicker()
    } catch {
      // The browser has no picker or blocks it here. The focused input still takes typed time.
    }
  }

  return (
    <Input
      ref={inputRef}
      type='time'
      disabled={disabled}
      // The browser's own picker icon goes away: the clock button does its job in every browser.
      className={cn('tabular-nums [&::-webkit-calendar-picker-indicator]:hidden', className)}
      endElement={(
        <button
          type='button'
          tabIndex={-1}
          aria-label={pickerLabel}
          disabled={disabled}
          className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'text-muted-foreground')}
          onClick={openPicker}
        >
          <Clock />
        </button>
      )}
      {...props}
    />
  )
}
