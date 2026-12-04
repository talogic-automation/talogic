import { type ClipboardEvent, type ComponentProps, type KeyboardEvent, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { useFieldControl } from '../field'
import { addTags, splitTags, TAG_DELIMITERS, type TagRules } from './tag-entry.algorithm'
import { Tag } from './tag.component'
import { tagsFieldClassName, tagsFieldInputClassName } from './tags-field.recipe'

/** Props of {@link TagsInput}. */
export interface TagsInputProps extends TagRules, Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'max'> {
  /** The tags, when the parent owns them. */
  value?:          string[]
  /** The first tags, when the input owns them. */
  defaultValue?:   string[]
  /** Called with the new list after a tag is added or removed. */
  onValueChange?:  (tags: string[]) => void
  /** Called with the text that `validate` or `max` refused. The text stays in the input, marked invalid. */
  onReject?:       (rejected: string[]) => void
  /** Adds the typed text when the input loses focus. Default true. */
  addOnBlur?:      boolean
  /** The accessible name of a tag's cross. Default `Remove <tag>`. */
  removeLabel?:    (tag: string) => string
  /** Classes for the field around the tags. */
  fieldClassName?: string
}

/**
 * A text input that turns entries into tags, for labels, keywords or e-mail recipients.
 *
 * Enter, a comma or a semicolon adds the typed text. A paste with several entries adds them all. Backspace in an
 * empty input highlights the last tag, and a second Backspace removes it. Each tag also has a cross. Inside a
 * {@link Field} it takes the field's label, hint and error.
 *
 * @param props - The tags, the rules (`max`, `validate`, `allowDuplicates`) and any `input` props.
 * @returns The tags input.
 */
export function TagsInput ({
  value, defaultValue = [], onValueChange, onReject, max, validate, allowDuplicates, addOnBlur = true,
  removeLabel = (tag) => `Remove ${tag}`, fieldClassName, className, disabled, placeholder,
  onKeyDown, onPaste, onBlur, ...props
}: TagsInputProps) {
  const [ownTags, setOwnTags] = useState(defaultValue)
  const [text, setText] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [highlighted, setHighlighted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const tags = value ?? ownTags
  const control = useFieldControl(props)
  const full = max !== undefined && tags.length >= max

  function change (next: string[]): void {
    if (value === undefined) setOwnTags(next)
    onValueChange?.(next)
  }

  function commit (candidates: string[]): void {
    if (candidates.length === 0) return
    const { tags: next, rejected } = addTags(tags, candidates, { max, validate, allowDuplicates })
    if (next.length !== tags.length) change(next)
    setText(rejected.join(', '))
    setInvalid(rejected.length > 0)
    if (rejected.length > 0) onReject?.(rejected)
  }

  function remove (index: number): void {
    change(tags.filter((_, at) => at !== index))
    setHighlighted(false)
    inputRef.current?.focus()
  }

  function keyDown (event: KeyboardEvent<HTMLInputElement>): void {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (['Enter', ',', ';'].includes(event.key)) {
      if (text.trim() === '' && event.key === 'Enter') return
      event.preventDefault()
      commit(splitTags(text))

      return
    }
    if (text === '' && event.key === 'Backspace' && tags.length > 0) {
      event.preventDefault()
      if (highlighted) remove(tags.length - 1)
      else setHighlighted(true)

      return
    }
    setHighlighted(false)
  }

  function paste (event: ClipboardEvent<HTMLInputElement>): void {
    onPaste?.(event)
    const pasted = event.clipboardData.getData('text')
    if (event.defaultPrevented || !TAG_DELIMITERS.test(pasted)) return
    event.preventDefault()
    commit(splitTags(`${text}${pasted}`))
  }

  return (
    // A click anywhere in the field puts the caret in its input, as in a plain text field.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <div
      data-slot='tags-input'
      className={cn(tagsFieldClassName, fieldClassName)}
      onClick={(event) => {
        if (event.target === event.currentTarget) inputRef.current?.focus()
      }}
    >
      {tags.map((tag, index) => (
        <Tag key={`${tag}-${String(index)}`} highlighted={highlighted && index === tags.length - 1} removeLabel={removeLabel(tag)} onRemove={disabled ? undefined : () => { remove(index) }}>
          {tag}
        </Tag>
      ))}
      <input
        ref={inputRef}
        type='text'
        data-slot='tags-input-input'
        value={text}
        disabled={disabled}
        placeholder={tags.length === 0 ? placeholder : undefined}
        readOnly={full}
        className={cn(tagsFieldInputClassName, className)}
        onChange={(event) => {
          setText(event.target.value)
          setInvalid(false)
          setHighlighted(false)
        }}
        onKeyDown={keyDown}
        onPaste={paste}
        onBlur={(event) => {
          onBlur?.(event)
          setHighlighted(false)
          if (addOnBlur && !invalid) commit(splitTags(text))
        }}
        {...props}
        {...control}
        aria-invalid={invalid || control['aria-invalid'] || undefined}
      />
    </div>
  )
}
