import { type KeyboardEvent, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { controlClassName } from './control.recipe'
import { useFieldControl } from './field-control.hook'

/** Props of {@link Editable}. */
export interface EditableProps {
  /** The text, for a controlled editable. */
  'value'?:         string
  /** The first text, for an uncontrolled editable. Default empty. */
  'defaultValue'?:  string
  /** Called with the new text when an edit is committed. */
  'onValueChange'?: (value: string) => void
  /** The text that shows when the value is empty. */
  'placeholder'?:   string
  /** The accessible name of the text and of its input, such as "Activity name". */
  'editLabel'?:     string
  'disabled'?:      boolean
  'id'?:            string
  'aria-invalid'?:  boolean
  'className'?:     string
}

/**
 * Text that people edit in place, such as a name in a list. A click, Enter or F2 on the text opens an input. Enter or
 * a click outside commits the edit, Escape cancels it. Both states have the control height, so the row does not
 * move. Inside a {@link Field} it takes the field's id, description and invalid state.
 *
 * @param props - `value` or `defaultValue`, `onValueChange`, `placeholder`, `editLabel` and `disabled`.
 * @returns The text button, or the input while editing.
 */
export function Editable ({ value, defaultValue = '', onValueChange, placeholder, editLabel, disabled, className, ...props }: EditableProps) {
  const [own, setOwn] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)
  const previewRef = useRef<HTMLButtonElement>(null)
  const control = useFieldControl(props)
  const current = value ?? own

  function finish (commit: boolean, refocus: boolean): void {
    if (draft === null) return
    if (commit && draft !== current) {
      if (value === undefined) setOwn(draft)
      onValueChange?.(draft)
    }
    setDraft(null)
    if (refocus) requestAnimationFrame(() => previewRef.current?.focus())
  }

  function handleKeyDown (event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key !== 'Enter' && event.key !== 'Escape') return
    event.preventDefault()
    finish(event.key === 'Enter', true)
  }

  if (draft !== null) {
    return (
      <input
        data-slot='editable-input'
        ref={(node) => { node?.focus() }}
        aria-label={editLabel}
        value={draft}
        placeholder={placeholder}
        className={cn(controlClassName, 'h-(--control-h) px-3', className)}
        onChange={(event) => { setDraft(event.target.value) }}
        onKeyDown={handleKeyDown}
        onBlur={() => { finish(true, false) }}
        onFocus={(event) => { event.currentTarget.select() }}
        {...control}
      />
    )
  }

  return (
    <button
      ref={previewRef}
      type='button'
      data-slot='editable'
      aria-label={editLabel}
      disabled={disabled}
      className={cn(
        // Layout: the same box as the input, so the row does not move when the input opens.
        'flex h-(--control-h) w-full min-w-0 cursor-text items-center rounded-md border border-transparent px-3 text-start',
        'text-(length:--control-fs) text-foreground',
        // States.
        'outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50',
        'aria-invalid:border-destructive',
        className,
      )}
      onClick={() => { setDraft(current) }}
      onKeyDown={(event) => {
        if (event.key !== 'F2') return
        event.preventDefault()
        setDraft(current)
      }}
      {...control}
    >
      <span className={cn('truncate', !current && 'text-muted-foreground')}>{current || placeholder}</span>
    </button>
  )
}
