import { Minus, Plus } from 'lucide-react'
import { type ComponentProps, type KeyboardEvent, useState } from 'react'
import { buttonVariants } from '../button'
import { cn } from '../../class-names'
import { controlClassName } from './control.recipe'
import { useFieldControl } from './field-control.hook'

/** Props of {@link NumberInput}. */
export interface NumberInputProps extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'> {
  /** The value, for a controlled input. Null when the input is empty. */
  value?:          number | null
  /** The first value, for an uncontrolled input. Default null (empty). */
  defaultValue?:   number | null
  /** Called with the new value after a step, an arrow key, or when the typed text is committed (blur or Enter). */
  onValueChange?:  (value: number | null) => void
  /** The lowest value. A typed or stepped value below it becomes `min`. */
  min?:            number
  /** The highest value. A typed or stepped value above it becomes `max`. */
  max?:            number
  /** The amount a button or an arrow key adds or takes away. Default 1. */
  step?:           number
  /** The accessible name of the minus button. Default "Decrease". */
  decrementLabel?: string
  /** The accessible name of the plus button. Default "Increase". */
  incrementLabel?: string
}

/**
 * A number field with a minus and a plus button, like Mantine's NumberInput: for counts and quantities that people
 * change by small steps, such as spoons or servings. The arrow keys step too, and typed text is committed on blur or
 * Enter, clamped to `min` and `max`. Inside a {@link Field} it takes the field's id, description and invalid state.
 *
 * @param props - `value` or `defaultValue`, `onValueChange`, `min`, `max`, `step`, the button labels and any `input` props.
 * @returns The input between its two step buttons.
 */
export function NumberInput ({ value, defaultValue = null, onValueChange, min = -Infinity, max = Infinity, step = 1, decrementLabel = 'Decrease', incrementLabel = 'Increase', className, disabled, onBlur, onKeyDown, ...props }: NumberInputProps) {
  const [own, setOwn] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)
  const control = useFieldControl(props)
  const current = value === undefined ? own : value

  function commit (next: number | null): void {
    const settled = next === null ? null : roundToStep(Math.min(max, Math.max(min, next)), step)
    setDraft(null)
    if (value === undefined) setOwn(settled)
    if (settled !== current) onValueChange?.(settled)
  }

  function nudge (direction: 1 | -1): void {
    const base = parseDraft(draft) ?? current ?? (Number.isFinite(min) ? min : 0)
    commit(base + direction * step)
  }

  function handleKeyDown (event: KeyboardEvent<HTMLInputElement>): void {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      nudge(event.key === 'ArrowUp' ? 1 : -1)
    } else if (draft !== null && event.key === 'Enter') commit(parseDraft(draft))
  }

  const stepper = cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'absolute top-1/2 -translate-y-1/2 text-muted-foreground')

  return (
    <span data-slot='number-input' className='relative flex w-full min-w-[calc(var(--control-h)*2+2.5rem)] items-center'>
      <button type='button' tabIndex={-1} aria-label={decrementLabel} disabled={Boolean(disabled) || (current !== null && current <= min)} className={cn(stepper, 'start-0.5')} onClick={() => { nudge(-1) }}>
        <Minus />
      </button>
      <input
        type='text'
        role='spinbutton'
        inputMode='decimal'
        autoComplete='off'
        aria-valuenow={current ?? undefined}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        disabled={disabled}
        className={cn(controlClassName, 'h-(--control-h) px-[calc(var(--control-h)-4px)] text-center tabular-nums', className)}
        value={draft ?? (current === null ? '' : String(current))}
        onChange={(event) => { setDraft(event.target.value) }}
        onBlur={(event) => { onBlur?.(event); if (draft !== null) commit(parseDraft(draft)) }}
        onKeyDown={handleKeyDown}
        {...props}
        {...control}
      />
      <button type='button' tabIndex={-1} aria-label={incrementLabel} disabled={Boolean(disabled) || (current !== null && current >= max)} className={cn(stepper, 'end-0.5')} onClick={() => { nudge(1) }}>
        <Plus />
      </button>
    </span>
  )
}

/**
 * The number in typed text.
 *
 * @param draft - The text, or null when nothing was typed.
 * @returns The number, or null for empty or unreadable text.
 */
function parseDraft (draft: string | null): number | null {
  if (draft === null || draft.trim() === '') return null
  const parsed = Number(draft.replace(',', '.'))

  return Number.isFinite(parsed) ? parsed : null
}

/**
 * Removes the float noise a step leaves, such as 0.30000000000000004 after 0.1 + 0.2.
 *
 * @param value - The value.
 * @param step - The step, whose decimals the value keeps.
 * @returns The rounded value.
 */
function roundToStep (value: number, step: number): number {
  const decimals = String(step).split('.', 2)[1]?.length ?? 0

  return Number(value.toFixed(Math.max(decimals, 0)))
}
