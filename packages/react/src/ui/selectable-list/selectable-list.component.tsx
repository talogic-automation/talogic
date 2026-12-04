import { createContext, use, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent } from 'react'
import { cn } from '../../class-names'
import { Checkbox } from '../choice'
import type { Selection } from './selection.hook'

interface SelectableListState {
  selection: Selection
  activeId:  string | undefined
  setActive: (id: string) => void
}

const SelectableListContext = createContext<SelectableListState | null>(null)

const rowSelector = '[data-slot="selectable-row"]'

/** Props of {@link SelectableList}. */
export interface SelectableListProps extends Omit<ComponentProps<'ul'>, 'onKeyDown'> {
  /** The selection from {@link useSelection}, made with the ids of the rows in display order. */
  selection: Selection
}

/**
 * A list of {@link SelectableRow} parts with Gmail-style multi-select. Each row has a checkbox, and one row is in the
 * tab order. Up and Down move between rows. Space toggles the focused row, Shift+Up and Shift+Down extend the
 * selection, Ctrl+A (or ⌘A) selects all, and Esc clears the selection.
 *
 * @param props - The selection, an accessible `aria-label`, and any `ul` props.
 * @returns The list.
 */
export function SelectableList ({ selection, className, children, ...props }: SelectableListProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const [focused, setFocused] = useState<string>()
  const activeId = focused !== undefined && selection.ids.includes(focused) ? focused : selection.ids[0]

  function onKeyDown (event: KeyboardEvent<HTMLUListElement>) {
    const target = event.target as HTMLElement
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      if (target.closest('input, textarea, [contenteditable="true"]')) return
      event.preventDefault()
      selection.selectAll()

      return
    }
    if (event.key === 'Escape' && selection.count > 0) {
      event.preventDefault()
      selection.clear()

      return
    }

    const row = target.closest<HTMLElement>(rowSelector)
    const id = row?.dataset.id
    if (id === undefined || !row) return

    if (target === row && event.key === ' ') {
      event.preventDefault()
      selection.toggle(id, { range: event.shiftKey })

      return
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return

    const rows = [...listRef.current?.querySelectorAll<HTMLElement>(rowSelector) ?? []]
    const next = rows[rows.indexOf(row) + (event.key === 'ArrowDown' ? 1 : -1)]
    const nextId = next?.dataset.id
    if (!next || nextId === undefined) return
    event.preventDefault()
    next.focus()
    if (event.shiftKey) selection.add([id, nextId])
  }

  return (
    <SelectableListContext value={{ selection, activeId, setActive: setFocused }}>
      {/* The rows hold the focus, and the list handles their keys by event delegation. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <ul
        ref={listRef}
        data-slot='selectable-list'
        data-selecting={selection.count > 0 || undefined}
        className={cn('flex flex-col', className)}
        onKeyDown={onKeyDown}
        {...props}
      >
        {children}
      </ul>
    </SelectableListContext>
  )
}

/** Props of {@link SelectableRow}. */
export interface SelectableRowProps extends Omit<ComponentProps<'li'>, 'id'> {
  /** The item id, one of the ids of the {@link Selection}. */
  id:    string
  /** The accessible name of the row checkbox, for example "Select Invoice 42". */
  label: string
}

/**
 * One row of a {@link SelectableList}: a checkbox, then the content. Shift-click on the checkbox selects a range.
 * While some rows are selected, a click on the row toggles it, and a link in the row does not open.
 *
 * @param props - The item id, the checkbox label, the content, and any `li` props.
 * @returns The row.
 * @throws {Error} When the row is not inside a {@link SelectableList}.
 */
export function SelectableRow ({ id, label, className, children, onClickCapture, onFocus, ...props }: SelectableRowProps) {
  const list = use(SelectableListContext)
  if (!list) throw new Error('SelectableRow must be inside a SelectableList.')
  const { selection, activeId, setActive } = list
  const selected = selection.isSelected(id)

  function toggleFromCheckbox (event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    selection.toggle(id, { range: event.shiftKey })
  }

  function captureClick (event: MouseEvent<HTMLLIElement>) {
    onClickCapture?.(event)
    if (selection.count === 0 || (event.target as HTMLElement).closest('[data-slot="checkbox"]')) return
    event.preventDefault()
    event.stopPropagation()
    selection.toggle(id, { range: event.shiftKey })
  }

  return (
    <li
      data-slot='selectable-row'
      data-id={id}
      data-state={selected ? 'selected' : undefined}
      tabIndex={activeId === id ? 0 : -1}
      className={cn(
        'flex items-center gap-3 border-b px-3 py-2.5 outline-none transition-colors hover:bg-muted/60',
        'focus-visible:shadow-[inset_3px_0_0_var(--brand)] focus-visible:bg-foreground/6 data-[state=selected]:bg-muted data-[state=selected]:focus-visible:bg-foreground/10',
        selection.count > 0 && 'cursor-pointer',
        className,
      )}
      onClickCapture={captureClick}
      onFocus={(event) => { setActive(id); onFocus?.(event) }}
      {...props}
    >
      <Checkbox aria-label={label} checked={selected} tabIndex={-1} onClick={toggleFromCheckbox} />
      <div className='min-w-0 flex-1'>{children}</div>
    </li>
  )
}
