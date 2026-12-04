import type { ReactNode } from 'react'
import { cn } from '../../class-names'
import { BulkActionBar } from './bulk-action-bar.component'
import { SelectAllCheckbox } from './select-all-checkbox.component'
import type { SelectionFilter } from './select-all-checkbox.component'
import type { Selection } from './selection.hook'

/** Props of {@link SelectionHeader}. */
export interface SelectionHeaderProps {
  /** The selection of the list. */
  selection:   Selection
  /** The actions for the selected items, for example buttons. They show only while some items are selected. */
  actions?:    ReactNode
  /** The menu rows of the header checkbox after "All" and "None", such as "Read" and "Unread". */
  filters?:    readonly SelectionFilter[]
  /** What the row shows while nothing is selected, for example "24 situations". */
  summary?:    ReactNode
  /** The text of the count. Default: "3 selected". */
  countLabel?: (count: number) => ReactNode
  /** Extra classes for the root. */
  className?:  string
}

/**
 * The header row of a selectable list, in the Gmail layout: the header checkbox and its menu always stay at the start
 * of the row, and the count and the actions show to its right while some items are selected. The checkbox also clears
 * the selection, so the row has no separate clear button. The row does not move or
 * change height when the selection changes. It sticks to the top of the scrolling area.
 *
 * @param props - The selection, the actions, the filters and the summary.
 * @returns The header row.
 */
export function SelectionHeader ({ selection, actions, filters, summary, countLabel, className }: SelectionHeaderProps) {
  return (
    <div data-slot='selection-header' className={cn('sticky top-0 z-10 flex min-h-11 items-center gap-2 border-b bg-background px-3', className)}>
      <SelectAllCheckbox selection={selection} filters={filters} />
      {selection.count === 0
        ? <div className='text-sm text-muted-foreground'>{summary}</div>
        : <BulkActionBar selection={selection} countLabel={countLabel} clearable={false} className='static flex-1 rounded-none border-0 bg-transparent p-0 shadow-none'>{actions}</BulkActionBar>}
    </div>
  )
}
