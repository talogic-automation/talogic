import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DropdownMenuItem } from '../menu'
import { BulkActionBar } from './bulk-action-bar.component'
import { SelectAllCheckbox } from './select-all-checkbox.component'
import { SelectableList, SelectableRow } from './selectable-list.component'
import { SelectionHeader } from './selection-header.component'
import { useSelection } from './selection.hook'

const items = [
  { id: 'a', title: 'Invoice 1', dismissed: false },
  { id: 'b', title: 'Invoice 2', dismissed: true },
  { id: 'c', title: 'Invoice 3', dismissed: false },
  { id: 'd', title: 'Invoice 4', dismissed: true },
]

function Inbox ({ onOpen = () => {}, onArchive = () => {} }: { onOpen?: () => void, onArchive?: (ids: string[]) => void }) {
  const selection = useSelection(items.map((item) => item.id))

  return (
    <>
      <SelectAllCheckbox selection={selection}>
        <DropdownMenuItem onSelect={() => selection.set(items.filter((item) => item.dismissed).map((item) => item.id))}>Dismissed</DropdownMenuItem>
      </SelectAllCheckbox>
      <BulkActionBar selection={selection}>
        <button type='button' onClick={() => onArchive([...selection.selected])}>Archive</button>
      </BulkActionBar>
      <SelectableList selection={selection} aria-label='Invoices'>
        {items.map((item) => (
          <SelectableRow key={item.id} id={item.id} label={`Select ${item.title}`}>
            <a href={`#${item.id}`} onClick={(event) => { event.preventDefault(); onOpen() }}>{item.title}</a>
          </SelectableRow>
        ))}
      </SelectableList>
    </>
  )
}

function Header () {
  const selection = useSelection(items.map((item) => item.id))
  const dismissed = new Set(items.filter((item) => item.dismissed).map((item) => item.id))

  return (
    <>
      <SelectionHeader selection={selection} summary='4 invoices' filters={[{ label: 'Dismissed', match: (id) => dismissed.has(id) }]} actions={<button type='button'>Archive</button>} />
      <SelectableList selection={selection} aria-label='Invoices'>
        {items.map((item) => <SelectableRow key={item.id} id={item.id} label={`Select ${item.title}`}>{item.title}</SelectableRow>)}
      </SelectableList>
    </>
  )
}

const box = (title: string) => screen.getByRole('checkbox', { name: `Select ${title}` })

describe('SelectableList', () => {
  it('selects a range with shift-click on the row checkboxes', async () => {
    const user = userEvent.setup()
    render(<Inbox />)
    await user.click(box('Invoice 1'))
    await user.keyboard('{Shift>}')
    await user.click(box('Invoice 3'))
    await user.keyboard('{/Shift}')

    expect(box('Invoice 1')).toBeChecked()
    expect(box('Invoice 2')).toBeChecked()
    expect(box('Invoice 3')).toBeChecked()
    expect(box('Invoice 4')).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Select all' })).toHaveAttribute('aria-checked', 'mixed')
  })

  it('opens the row link only while nothing is selected', async () => {
    const user = userEvent.setup()
    const onOpen = jest.fn()
    render(<Inbox onOpen={onOpen} />)
    await user.click(screen.getByRole('link', { name: 'Invoice 1' }))
    expect(onOpen).toHaveBeenCalledTimes(1)

    await user.click(box('Invoice 2'))
    await user.click(screen.getByRole('link', { name: 'Invoice 1' }))

    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(box('Invoice 1')).toBeChecked()
  })

  it('shows the count and the actions in the bulk action bar', async () => {
    const user = userEvent.setup()
    const onArchive = jest.fn()
    render(<Inbox onArchive={onArchive} />)
    expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()

    await user.click(box('Invoice 2'))
    await user.click(box('Invoice 4'))
    expect(screen.getByRole('toolbar', { name: 'Bulk actions' })).toHaveTextContent('2 selected')

    await user.click(screen.getByRole('button', { name: 'Archive' }))
    expect(onArchive).toHaveBeenCalledWith(['b', 'd'])

    await user.click(screen.getByRole('button', { name: 'Clear selection' }))
    expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()
  })

  it('selects all, none and a product filter from the header checkbox', async () => {
    const user = userEvent.setup()
    render(<Inbox />)
    const all = screen.getByRole('checkbox', { name: 'Select all' })
    await user.click(all)
    expect(all).toBeChecked()

    await user.click(all)
    expect(all).not.toBeChecked()

    await user.click(screen.getByRole('button', { name: 'Selection options' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Dismissed' }))
    expect(box('Invoice 2')).toBeChecked()
    expect(box('Invoice 4')).toBeChecked()
    expect(box('Invoice 1')).not.toBeChecked()

    await user.click(screen.getByRole('button', { name: 'Selection options' }))
    await user.click(await screen.findByRole('menuitem', { name: 'None' }))
    expect(all).not.toBeChecked()
  })

  it('keeps the header checkbox in place and shows the actions and filters on its row', async () => {
    const user = userEvent.setup()
    const { container } = render(<Header />)
    const row = container.querySelector('[data-slot=selection-header]')
    const all = screen.getByRole('checkbox', { name: 'Select all' })
    expect(row).toHaveTextContent('4 invoices')

    await user.click(screen.getByRole('button', { name: 'Selection options' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Dismissed' }))

    expect(box('Invoice 2')).toBeChecked()
    expect(box('Invoice 1')).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Select all' })).toBe(all)
    expect(row).toContainElement(all)
    expect(row).toContainElement(screen.getByRole('button', { name: 'Archive' }))
    expect(row).toHaveTextContent('2 selected')
    expect(screen.queryByRole('button', { name: 'Clear selection' })).not.toBeInTheDocument()
  })

  it('supports Space, Shift+arrows, Ctrl+A and Esc', async () => {
    const user = userEvent.setup()
    render(<Inbox />)
    const rows = screen.getAllByRole('listitem')
    expect(rows[0]).toHaveAttribute('tabindex', '0')
    expect(rows[1]).toHaveAttribute('tabindex', '-1')

    rows[0]?.focus()
    await user.keyboard(' ')
    expect(box('Invoice 1')).toBeChecked()

    await user.keyboard('{ArrowDown}')
    expect(rows[1]).toHaveFocus()
    expect(box('Invoice 2')).not.toBeChecked()

    await user.keyboard('{Shift>}{ArrowDown}{/Shift}')
    expect(rows[2]).toHaveFocus()
    expect(box('Invoice 2')).toBeChecked()
    expect(box('Invoice 3')).toBeChecked()

    await user.keyboard('{Escape}')
    expect(screen.getByRole('checkbox', { name: 'Select all' })).not.toBeChecked()

    await user.keyboard('{Control>}a{/Control}')
    expect(screen.getByRole('checkbox', { name: 'Select all' })).toBeChecked()
  })
})
