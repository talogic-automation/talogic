import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FileTextIcon, FolderIcon } from '@talogic/icons'
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, TreeView, type TreeNode } from '@talogic/react'
import { MoreHorizontal } from 'lucide-react'

const meta = {
  title: 'Primitives/Tree view',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const PAGES: TreeNode[] = [
  {
    id:       'carbonara',
    label:    'Pasta Carbonara',
    icon:     <FileTextIcon />,
    children: [
      { id: 'sauce', label: 'Sauce ratios', icon: <FileTextIcon /> },
      { id: 'untitled', label: 'Untitled', icon: <FileTextIcon />, children: [] },
    ],
  },
  { id: 'bread', label: 'Sourdough', icon: <FileTextIcon />, children: [{ id: 'starter', label: 'Starter feeding', icon: <FileTextIcon /> }] },
  { id: 'soups', label: 'Soups', icon: <FolderIcon /> },
]

/** A page tree: arrow keys move and open, Enter selects, and each row has a menu on hover. */
export const Pages: Story = {
  render: function PagesStory () {
    const [selected, setSelected] = useState('sauce')

    return (
      <div className='w-72 rounded-lg border p-1'>
        <TreeView
          aria-label='Pages'
          items={PAGES}
          defaultExpanded={['carbonara']}
          selectedId={selected}
          onSelect={(node) => { setSelected(node.id) }}
          renderActions={(node) => (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' size='icon-sm' aria-label={`Actions for ${String(node.label)}`}><MoreHorizontal /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem>New sub-page</DropdownMenuItem>
                <DropdownMenuItem>Move up</DropdownMenuItem>
                <DropdownMenuItem>Move down</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant='destructive'>Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        />
      </div>
    )
  },
}
