import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../class-names'
import { Button } from '../button'
import type { Selection } from './selection.hook'

/** Props of {@link BulkActionBar}. */
export interface BulkActionBarProps {
  /** The selection of the list. */
  selection:   Selection
  /** The actions for the selected items, for example buttons. */
  children?:   ReactNode
  /** The text of the count. Default: "3 selected". */
  countLabel?: (count: number) => ReactNode
  /** The accessible name of the toolbar. */
  label?:      string
  /** Shows a button that clears the selection. Turn it off where the select-all checkbox is beside the bar. */
  clearable?:  boolean
  /** The accessible name of the button that clears the selection. */
  clearLabel?: string
  /** Extra classes for the root. */
  className?:  string
}

/**
 * The toolbar of a selectable list while some items are selected: the count, the actions the product passes in, and
 * (unless `clearable` is off) a button that clears the selection. It sticks to the top of the scrolling area, so it
 * stays in view while the list scrolls. It shows nothing when no item is selected.
 *
 * @param props - The selection, the actions and the labels.
 * @returns The toolbar, or nothing.
 */
export function BulkActionBar ({ selection, children, countLabel = (count) => `${count} selected`, label = 'Bulk actions', clearable = true, clearLabel = 'Clear selection', className }: BulkActionBarProps) {
  if (selection.count === 0) return null

  return (
    <div
      role='toolbar'
      aria-label={label}
      data-slot='bulk-action-bar'
      className={cn('sticky top-0 z-10 flex items-center gap-2 rounded-md border bg-background px-3 py-1.5 shadow-sm', className)}
    >
      <span className='text-sm font-medium tabular-nums'>{countLabel(selection.count)}</span>
      <div className='flex flex-1 flex-wrap items-center gap-1.5'>{children}</div>
      {clearable && <Button variant='ghost' size='icon-sm' aria-label={clearLabel} onClick={selection.clear}><X /></Button>}
    </div>
  )
}
