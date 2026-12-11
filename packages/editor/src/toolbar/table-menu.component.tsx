import { TableCellsMergeIcon, TableCellsSplitIcon, TableColumnDeleteIcon, TableColumnInsertLeftIcon, TableColumnInsertRightIcon, TableDeleteIcon, TableHeaderColumnIcon, TableHeaderRowIcon, TableIcon, TablePlusIcon, TableRowDeleteIcon, TableRowInsertAboveIcon, TableRowInsertBelowIcon } from '@verogic/icons'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@verogic/react'
import type { ChainedCommands, Editor } from '@tiptap/react'
import type { ReactNode } from 'react'
import type { RichTextLabels } from './rich-text-labels.content'
import { ToolbarButton } from './toolbar-button.component'

interface TableAction {
  label:   keyof RichTextLabels
  icon:    ReactNode
  command: (chain: ChainedCommands) => ChainedCommands
}

/** The actions inside a table, in groups. */
const TABLE_ACTIONS: readonly (readonly TableAction[])[] = [
  [
    { label: 'tableRowAbove', icon: <TableRowInsertAboveIcon />, command: (chain) => chain.addRowBefore() },
    { label: 'tableRowBelow', icon: <TableRowInsertBelowIcon />, command: (chain) => chain.addRowAfter() },
    { label: 'tableRowDelete', icon: <TableRowDeleteIcon />, command: (chain) => chain.deleteRow() },
  ],
  [
    { label: 'tableColumnLeft', icon: <TableColumnInsertLeftIcon />, command: (chain) => chain.addColumnBefore() },
    { label: 'tableColumnRight', icon: <TableColumnInsertRightIcon />, command: (chain) => chain.addColumnAfter() },
    { label: 'tableColumnDelete', icon: <TableColumnDeleteIcon />, command: (chain) => chain.deleteColumn() },
  ],
  [
    { label: 'tableMergeCells', icon: <TableCellsMergeIcon />, command: (chain) => chain.mergeCells() },
    { label: 'tableSplitCell', icon: <TableCellsSplitIcon />, command: (chain) => chain.splitCell() },
    { label: 'tableHeaderRow', icon: <TableHeaderRowIcon />, command: (chain) => chain.toggleHeaderRow() },
    { label: 'tableHeaderColumn', icon: <TableHeaderColumnIcon />, command: (chain) => chain.toggleHeaderColumn() },
  ],
  [{ label: 'tableDelete', icon: <TableDeleteIcon />, command: (chain) => chain.deleteTable() }],
]

/** Props of {@link TableMenu}. */
export interface TableMenuProps {
  editor:  Editor
  /** Whether the cursor is in a table. Outside one, the menu only inserts a table. */
  inTable: boolean
  labels:  RichTextLabels
}

/**
 * The table menu: insert a 3 × 3 table with a header row, or, inside a table, add and delete rows and columns, merge
 * and split cells, switch the header row and column, and delete the table. Actions that cannot run are disabled.
 *
 * @param props - The editor, whether the cursor is in a table, and the labels.
 * @returns The menu.
 */
export function TableMenu ({ editor, inTable, labels }: TableMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ToolbarButton label={labels.table} icon={<TableIcon />} pressed={inTable} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='start'>
        <DropdownMenuItem disabled={inTable} onSelect={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>
          <TablePlusIcon />{labels.tableInsert}
        </DropdownMenuItem>
        {TABLE_ACTIONS.map((group) => (
          <div key={group[0]?.label} role='none'>
            <DropdownMenuSeparator />
            {group.map((action) => (
              <DropdownMenuItem key={action.label} disabled={!inTable || !action.command(editor.can().chain()).run()} onSelect={() => action.command(editor.chain().focus()).run()}>
                {action.icon}{labels[action.label]}
              </DropdownMenuItem>
            ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
