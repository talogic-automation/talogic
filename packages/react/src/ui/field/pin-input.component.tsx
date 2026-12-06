import { type ClipboardEvent, type KeyboardEvent, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { controlClassName } from './control.recipe'
import { useFieldControl, useFieldLabelId } from './field-control.hook'

/** Props of {@link PinInput}. */
export interface PinInputProps {
  /** The number of cells. Default 6. */
  'length'?:        number
  /** The code, for a controlled input. */
  'value'?:         string
  /** The first code, for an uncontrolled input. Default empty. */
  'defaultValue'?:  string
  /** Called with the code after each change. */
  'onValueChange'?: (value: string) => void
  /** Called with the code when all the cells are full. */
  'onComplete'?:    (value: string) => void
  /** The characters the cells accept. Default `numeric` (digits only). */
  'type'?:          'numeric' | 'alphanumeric'
  /** Hides the characters, like a password. */
  'mask'?:          boolean
  'disabled'?:      boolean
  /** The accessible name of one cell. Default "Digit 2 of 6" (or "Character 2 of 6" for alphanumeric). */
  'cellLabel'?:     (position: number, length: number) => string
  /** The accessible name of the group. Inside a {@link Field}, the field label names it. */
  'aria-label'?:    string
  'id'?:            string
  'aria-invalid'?:  boolean
  'className'?:     string
}

const ACCEPTS = { numeric: /\d/, alphanumeric: /[\da-z]/i }

/**
 * A row of one-character cells for a one-time code, such as a sign-in or an email code. Typing moves to the next
 * cell, Backspace on an empty cell goes back, the arrow keys, Home and End move, and a paste fills the cells from the
 * focused one. The first cell asks the browser for the one-time code. Inside a {@link Field} it takes the field's id
 * (on the first cell), description and invalid state.
 *
 * @param props - `length`, `value` or `defaultValue`, `onValueChange`, `onComplete`, `type`, `mask`, `cellLabel`.
 * @returns The group of cells.
 */
export function PinInput ({ length = 6, value, defaultValue = '', onValueChange, onComplete, type = 'numeric', mask = false, disabled, cellLabel, className, ...props }: PinInputProps) {
  const [own, setOwn] = useState(defaultValue)
  const cellsRef = useRef<(HTMLInputElement | null)[]>([])
  const control = useFieldControl(props)
  const labelId = useFieldLabelId()
  const code = (value ?? own).slice(0, length)
  const name = cellLabel ?? ((position: number, total: number) => `${type === 'numeric' ? 'Digit' : 'Character'} ${String(position)} of ${String(total)}`)

  function focusCell (index: number): void {
    const cell = cellsRef.current[Math.max(0, Math.min(length - 1, index))]
    cell?.focus()
    cell?.select()
  }

  function write (index: number, text: string): void {
    const accepted = [...text].filter((character) => ACCEPTS[type].test(character))
    const chars = Array.from({ length }, (_, position) => code[position] ?? '')
    if (accepted.length === 0) chars[index] = ''
    const fitting = accepted.slice(0, length - index)
    for (const [offset, character] of fitting.entries()) chars[index + offset] = character
    const next = chars.join('')
    if (value === undefined) setOwn(next)
    if (next !== code) onValueChange?.(next)
    if (accepted.length > 0) focusCell(index + accepted.length)
    if (next.length === length && !chars.includes('')) onComplete?.(next)
  }

  function handleKeyDown (event: KeyboardEvent<HTMLInputElement>, index: number): void {
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const moves = new Map([['Home', 0], ['End', length - 1], [forward, index + 1], [forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight', index - 1]])
    const move = moves.get(event.key)
    if (event.key === 'Backspace' && !code[index] && index > 0) {
      event.preventDefault()
      write(index - 1, '')
      focusCell(index - 1)
    } else if (move !== undefined) {
      event.preventDefault()
      focusCell(move)
    }
  }

  function handlePaste (event: ClipboardEvent<HTMLInputElement>, index: number): void {
    event.preventDefault()
    write(index, event.clipboardData.getData('text'))
  }

  return (
    <div
      role='group'
      data-slot='pin-input'
      aria-label={labelId ? undefined : props['aria-label']}
      aria-labelledby={labelId}
      className={cn('flex gap-2', className)}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(node) => { cellsRef.current[index] = node }}
          id={index === 0 ? control.id : undefined}
          type={mask ? 'password' : 'text'}
          inputMode={type === 'numeric' ? 'numeric' : 'text'}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={name(index + 1, length)}
          aria-describedby={control['aria-describedby']}
          aria-invalid={control['aria-invalid']}
          disabled={disabled}
          value={code[index] ?? ''}
          className={cn(controlClassName, 'size-(--control-h) shrink-0 p-0 text-center font-medium tabular-nums uppercase')}
          onChange={(event) => { write(index, event.target.value.replace(code[index] ?? '', '') || event.target.value) }}
          onKeyDown={(event) => { handleKeyDown(event, index) }}
          onPaste={(event) => { handlePaste(event, index) }}
          onFocus={(event) => { event.currentTarget.select() }}
        />
      ))}
    </div>
  )
}
