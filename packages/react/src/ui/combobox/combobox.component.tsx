import { Command as CommandPrimitive } from 'cmdk'
import { Check, ChevronDown, LoaderCircle, Plus, X } from 'lucide-react'
import { type ReactNode, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { useFieldControl, useFieldLabelId } from '../field'
import { menuItemClassName } from '../menu'
import { Popover, PopoverAnchor, PopoverContent } from '../overlay'
import { Tag, tagsFieldClassName, tagsFieldInputClassName } from '../tags-input'
import type { ComboboxLoader, ComboboxOption } from './combobox-option.contract'
import { useOptionSearch } from './option-search.hook'

/** Props every {@link Combobox} takes. */
interface ComboboxCommonProps {
  /** Eager mode: every choice, filtered in the browser as the person types. */
  'options'?:          ComboboxOption[]
  /** Lazy mode: loads the choices for each query from a server. Use it in place of `options`. */
  'loadOptions'?:      ComboboxLoader
  /** Lazy mode: how long to wait after the last key press. Default 250 ms. */
  'debounceMs'?:       number
  /** Lazy mode: the shortest query that starts a search. Default 1. */
  'minQueryLength'?:   number
  /**
   * Turns typed text that matches no choice into a new one, for example an e-mail address that is not in the
   * contacts. Return null to refuse the text. Without it, only listed choices can be picked.
   */
  'createOption'?:     (text: string) => ComboboxOption | null
  /** The list row that offers the new choice. Default `Use "<text>"`. */
  'createLabel'?:      (text: string) => ReactNode
  /** Shown when nothing matches. Default "No results". */
  'emptyText'?:        ReactNode
  /** Lazy mode: shown while a search runs. Default "Searching…". */
  'loadingText'?:      ReactNode
  /** Lazy mode: shown when a search fails. Default "The search failed. Try again." */
  'errorText'?:        ReactNode
  /** Lazy mode: shown before the query is long enough. Default "Type to search". */
  'idleText'?:         ReactNode
  'placeholder'?:      string
  'disabled'?:         boolean
  'id'?:               string
  'aria-label'?:       string
  'aria-describedby'?: string
  'aria-invalid'?:     boolean | 'true' | 'false'
  /** Classes for the field. */
  'className'?:        string
  /** Classes for the floating list. */
  'contentClassName'?: string
}

/** Props of a {@link Combobox} that holds one choice. */
export interface SingleComboboxProps extends ComboboxCommonProps {
  multiple?:      false
  /** The choice, when the parent owns it. */
  value?:         ComboboxOption | null
  /** The first choice, when the combobox owns it. */
  defaultValue?:  ComboboxOption | null
  /** Called with the new choice, or null after a clear. */
  onValueChange?: (option: ComboboxOption | null) => void
}

/** Props of a {@link Combobox} that holds several choices as tags. */
export interface MultipleComboboxProps extends ComboboxCommonProps {
  multiple:       true
  /** The choices, when the parent owns them. */
  value?:         ComboboxOption[]
  /** The first choices, when the combobox owns them. */
  defaultValue?:  ComboboxOption[]
  /** Called with the new list. */
  onValueChange?: (options: ComboboxOption[]) => void
  /** The most choices it can hold. */
  max?:           number
}

/** Props of {@link Combobox}. */
export type ComboboxProps = SingleComboboxProps | MultipleComboboxProps

/** The cmdk value of the row that creates a choice from the typed text. */
const CREATE = '\0create'

/**
 * A select with a search box. It replaces a "Find" button: the list filters while the person types.
 *
 * Two sources: eager (`options`, filtered in the browser) and lazy (`loadOptions`, a server search with a pause,
 * cancelled stale requests and loading, empty and error rows). Two modes: one choice (the input shows its label,
 * with a clear cross) or `multiple` (the choices become tags, and Backspace in the empty input highlights, then
 * removes, the last one). `createOption` accepts typed text that is not in the list, such as a new e-mail address.
 *
 * Arrow keys move in the list, Enter picks, Escape closes. Inside a {@link Field} it takes the field's label, hint
 * and error.
 *
 * @param props - The source, the mode and its value, and the texts of the list states.
 * @returns The combobox.
 */
export function Combobox (props: ComboboxProps) {
  const {
    options, loadOptions, debounceMs, minQueryLength = loadOptions ? 1 : 0, createOption, createLabel = (text) => `Use "${text}"`,
    emptyText = 'No results', loadingText = 'Searching…', errorText = 'The search failed. Try again.', idleText = 'Type to search',
    placeholder, disabled, className, contentClassName,
  } = props
  const lazy = loadOptions !== undefined
  const control = useFieldControl({ 'id': props.id, 'aria-describedby': props['aria-describedby'], 'aria-invalid': props['aria-invalid'] })

  const [ownSingle, setOwnSingle] = useState(props.multiple ? null : props.defaultValue ?? null)
  const [ownMultiple, setOwnMultiple] = useState(props.multiple ? props.defaultValue ?? [] : [])
  const single = props.multiple ? null : (props.value === undefined ? ownSingle : props.value)
  const chosen = props.multiple ? (props.value ?? ownMultiple) : (single ? [single] : [])

  const [open, setOpen] = useState(false)
  const [text, setText] = useState(single?.label ?? '')
  const [typed, setTyped] = useState(false)
  const typedRef = useRef(false)

  typedRef.current = typed
  const [highlighted, setHighlighted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)

  // cmdk writes its own id and points the input at its own hidden label, after the props it gets. Point it at the
  // field's label instead, or drop cmdk's label when aria-label names the input.
  const labelId = useFieldLabelId()
  const ariaLabel = props['aria-label']
  useLayoutEffect(() => {
    const element = inputRef.current
    if (!element) return
    if (labelId) element.setAttribute('aria-labelledby', labelId)
    else if (ariaLabel) element.removeAttribute('aria-labelledby')
  }, [labelId, ariaLabel])

  const query = typed ? text : ''
  const search = useOptionSearch(loadOptions, query, { debounceMs, minQueryLength })
  const list = lazy ? search.options : options ?? []
  const created = createOption && query.trim() !== '' && list.every((option) => option.label.toLowerCase() !== query.trim().toLowerCase())
    ? createOption(query.trim())
    : null
  const full = props.multiple && props.max !== undefined && chosen.length >= props.max

  function setSingle (option: ComboboxOption | null): void {
    if (props.multiple) return
    if (props.value === undefined) setOwnSingle(option)
    props.onValueChange?.(option)
  }

  function setMultiple (next: ComboboxOption[]): void {
    if (!props.multiple) return
    if (props.value === undefined) setOwnMultiple(next)
    props.onValueChange?.(next)
  }

  function pick (option: ComboboxOption): void {
    setTyped(false)
    setHighlighted(false)
    if (!props.multiple) {
      setSingle(option)
      setText(option.label)
      setOpen(false)

      return
    }
    const has = chosen.some((item) => item.value === option.value)
    if (!has && full) return
    setMultiple(has ? chosen.filter((item) => item.value !== option.value) : [...chosen, option])
    setText('')
  }

  function close (): void {
    setOpen(false)
    setTyped(false)
    setHighlighted(false)
    setText(props.multiple ? '' : single?.label ?? '')
  }

  const isChosen = (option: ComboboxOption): boolean => chosen.some((item) => item.value === option.value)

  return (
    <CommandPrimitive data-slot='combobox' shouldFilter={!lazy} filter={(value, search, keywords) => (typedRef.current ? matchScore(search, [value, ...keywords ?? []]) : 1)} loop className='w-full'>
      <Popover open={open} onOpenChange={(next) => { if (!next) close() }}>
        <PopoverAnchor asChild>
          {/* A click anywhere in the field puts the caret in its input, as in a plain text field. */}
          {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events */}
          <div
            ref={anchorRef}
            data-slot='combobox-field'
            className={cn(tagsFieldClassName, 'pe-1', className)}
            onClick={(event) => {
              if (event.target === event.currentTarget) inputRef.current?.focus()
            }}
          >
            {props.multiple
              ? chosen.map((option, index) => (
                  <Tag key={option.value} highlighted={highlighted && index === chosen.length - 1} removeLabel={`Remove ${option.label}`} onRemove={disabled ? undefined : () => { pick(option) }}>
                    {option.label}
                  </Tag>
                ))
              : (!typed && single?.icon ? <span aria-hidden='true' className='ms-1 flex text-muted-foreground [&_svg]:size-4'>{single.icon}</span> : null)}
            <CommandPrimitive.Input
              ref={inputRef}
              data-slot='combobox-input'
              value={text}
              disabled={disabled}
              readOnly={full}
              placeholder={chosen.length === 0 || !props.multiple ? placeholder : undefined}
              aria-label={props['aria-label']}
              className={tagsFieldInputClassName}
              onValueChange={(next) => {
                setText(next)
                setTyped(true)
                setHighlighted(false)
                setOpen(true)
              }}
              onFocus={() => { if (!lazy) setOpen(true) }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  if (open) event.preventDefault()
                  close()
                } else if (!open && event.key === 'ArrowDown') {
                  setOpen(true)
                } else if (text === '' && event.key === 'Backspace' && props.multiple && chosen.length > 0) {
                  event.preventDefault()
                  const last = chosen.at(-1)
                  if (highlighted && last) pick(last)
                  else setHighlighted(true)
                }
              }}
              {...control}
            />
            {single && !disabled && !props.multiple
              ? (
                  <button
                    type='button'
                    aria-label='Clear'
                    className='grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5'
                    onClick={() => {
                      setSingle(null)
                      setText('')
                      inputRef.current?.focus()
                    }}
                  >
                    <X aria-hidden='true' />
                  </button>
                )
              : null}
            {lazy
              ? null
              : <ChevronDown aria-hidden='true' className={cn('mx-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none', open && 'rotate-180')} />}
          </div>
        </PopoverAnchor>
        <PopoverContent
          align='start'
          sideOffset={4}
          className={cn('w-(--radix-popover-trigger-width) min-w-56 p-1', contentClassName)}
          onOpenAutoFocus={(event) => { event.preventDefault() }}
          onInteractOutside={(event) => {
            if (event.target instanceof Node && anchorRef.current?.contains(event.target)) event.preventDefault()
          }}
          onMouseDown={(event) => { event.preventDefault() }}
        >
          <CommandPrimitive.List data-slot='combobox-list' className='max-h-72 overflow-y-auto'>
            {lazy && search.status === 'idle' ? <ComboboxNote>{idleText}</ComboboxNote> : null}
            {lazy && search.status === 'loading' ? <ComboboxNote><LoaderCircle aria-hidden='true' className='size-4 animate-spin' />{loadingText}</ComboboxNote> : null}
            {lazy && search.status === 'error' ? <ComboboxNote tone='destructive'>{errorText}</ComboboxNote> : null}
            {!lazy || search.status === 'done'
              ? (
                  <CommandPrimitive.Empty className='px-2.5 py-5 text-center text-sm text-muted-foreground'>{created ? null : emptyText}</CommandPrimitive.Empty>
                )
              : null}
            {(!lazy || search.status === 'done') && list.map((option) => (
              <CommandPrimitive.Item
                key={option.value}
                value={option.value}
                keywords={[option.label, option.description ?? '']}
                disabled={option.disabled}
                onSelect={() => { pick(option) }}
                className={cn(menuItemClassName, 'data-[selected=true]:bg-accent')}
              >
                {option.icon ? <span aria-hidden='true' className='flex shrink-0 text-muted-foreground [&_svg]:size-4'>{option.icon}</span> : null}
                <span className='flex min-w-0 flex-1 flex-col'>
                  <span className='truncate'>{option.label}</span>
                  {option.description ? <span className='truncate text-xs text-muted-foreground'>{option.description}</span> : null}
                </span>
                <Check aria-hidden='true' className={cn('size-4 shrink-0 text-brand', isChosen(option) ? 'opacity-100' : 'opacity-0')} />
              </CommandPrimitive.Item>
            ))}
            {created
              ? (
                  <CommandPrimitive.Item forceMount value={CREATE} onSelect={() => { pick(created) }} className={cn(menuItemClassName, 'data-[selected=true]:bg-accent')}>
                    <Plus aria-hidden='true' className='size-4 shrink-0 text-brand' />
                    <span className='truncate'>{createLabel(query.trim())}</span>
                  </CommandPrimitive.Item>
                )
              : null}
          </CommandPrimitive.List>
        </PopoverContent>
      </Popover>
    </CommandPrimitive>
  )
}

/**
 * Scores a choice against the query: 2 when a searched text starts with it, 1 when one contains it, 0 otherwise.
 * cmdk sorts by the score and hides a choice that scores 0.
 *
 * @param search - The typed query.
 * @param texts - The value, label and description of the choice.
 * @returns The score.
 */
function matchScore (search: string, texts: string[]): number {
  const query = search.trim().toLowerCase()
  if (query === '') return 1
  const haystack = texts.map((text) => text.toLowerCase())
  if (haystack.some((text) => text.startsWith(query))) return 2

  return haystack.some((text) => text.includes(query)) ? 1 : 0
}

/**
 * A line of state in the list (idle, loading or error), read out by assistive technology.
 *
 * @param props - The text and its tone.
 * @param props.children - The text.
 * @param props.tone - `destructive` for an error.
 * @returns The line.
 */
function ComboboxNote ({ children, tone }: { children: ReactNode, tone?: 'destructive' }) {
  return (
    <div role='status' className={cn('flex items-center justify-center gap-2 px-2.5 py-5 text-sm', tone === 'destructive' ? 'text-destructive' : 'text-muted-foreground')}>
      {children}
    </div>
  )
}
