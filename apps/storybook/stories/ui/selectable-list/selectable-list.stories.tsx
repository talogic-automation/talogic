import type { Meta, StoryObj } from '@storybook/react-vite'
import { Archive, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Badge, BulkActionBar, Button, DropdownMenuItem, SelectableList, SelectableRow, SelectAllCheckbox, useSelection } from '@talogic/react'

const meta = {
  title: 'Primitives/Selectable list',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

interface Situation {
  id:        string
  title:     string
  dismissed: boolean
}

const situations: Situation[] = Array.from({ length: 24 }, (_, index) => ({
  id:        `s${index + 1}`,
  title:     `Situation ${index + 1}`,
  dismissed: index % 3 === 0,
}))

/**
 * Gmail-style multi-select. Shift-click a checkbox to select a range. While some rows are selected, a click on a row
 * toggles it and the link does not open. With a row in focus, Space toggles it, Shift+Up and Shift+Down extend the
 * selection, Ctrl+A selects all, and Esc clears. The bulk action bar stays at the top while the list scrolls.
 */
export const Default: Story = {
  render: function Render () {
    const [items, setItems] = useState(situations)
    const selection = useSelection(items.map((item) => item.id))
    const remove = () => setItems((previous) => previous.filter((item) => !selection.selected.has(item.id)))

    return (
      <div className='flex h-[420px] max-w-xl flex-col gap-2 overflow-y-auto rounded-md border p-3'>
        <BulkActionBar selection={selection}>
          <Button size='sm' variant='outline' onClick={remove}><Archive />Archive</Button>
          <Button size='sm' variant='outline' onClick={remove}><Trash2 />Delete</Button>
        </BulkActionBar>
        <div className='flex items-center gap-2 px-3'>
          <SelectAllCheckbox selection={selection}>
            <DropdownMenuItem onSelect={() => selection.set(items.filter((item) => item.dismissed).map((item) => item.id))}>Dismissed</DropdownMenuItem>
          </SelectAllCheckbox>
          <span className='text-sm text-muted-foreground'>{items.length} situations</span>
        </div>
        <SelectableList selection={selection} aria-label='Situations'>
          {items.map((item) => (
            <SelectableRow key={item.id} id={item.id} label={`Select ${item.title}`}>
              <a href={`#${item.id}`} className='flex items-center gap-2 text-sm hover:underline'>
                {item.title}
                {item.dismissed && <Badge variant='secondary'>Dismissed</Badge>}
              </a>
            </SelectableRow>
          ))}
        </SelectableList>
      </div>
    )
  },
}
