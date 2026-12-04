import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../class-names'
import { Button } from '../button'
import { Checkbox } from '../choice'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../menu'
import type { Selection } from './selection.hook'

/** Props of {@link SelectAllCheckbox}. */
export interface SelectAllCheckboxProps {
  /** The selection of the list. */
  selection:  Selection
  /** Extra menu rows after "All" and "None", for example a `DropdownMenuItem` that selects the dismissed items. */
  children?:  ReactNode
  /** The accessible name of the checkbox. */
  label?:     string
  /** The accessible name of the menu button. */
  menuLabel?: string
  /** The text of the row that selects all items. */
  allLabel?:  string
  /** The text of the row that clears the selection. */
  noneLabel?: string
  /** Extra classes for the root. */
  className?: string
}

/**
 * The header checkbox of a selectable list, with a menu. The checkbox is checked when all items are selected and
 * indeterminate when some are. A click selects all when none is selected, and clears the selection otherwise. The
 * menu has "All", "None" and the rows the product passes in.
 *
 * @param props - The selection, the extra menu rows and the labels.
 * @returns The checkbox and its menu button.
 */
export function SelectAllCheckbox ({ selection, children, label = 'Select all', menuLabel = 'Selection options', allLabel = 'All', noneLabel = 'None', className }: SelectAllCheckboxProps) {
  return (
    <div data-slot='select-all-checkbox' className={cn('inline-flex items-center gap-0.5', className)}>
      <Checkbox
        aria-label={label}
        checked={selection.allState}
        onCheckedChange={() => { if (selection.allState === false) selection.selectAll(); else selection.clear() }}
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' size='icon-sm' aria-label={menuLabel}><ChevronDown /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='start'>
          <DropdownMenuItem onSelect={selection.selectAll}>{allLabel}</DropdownMenuItem>
          <DropdownMenuItem onSelect={selection.clear}>{noneLabel}</DropdownMenuItem>
          {children && <><DropdownMenuSeparator />{children}</>}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
