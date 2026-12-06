import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Card, SortableHandle, SortableList } from '@talogic/react'

const meta = {
  title: 'Primitives/Sortable list',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const ACTIVITIES = [
  { id: 'get-ready', label: 'Get ready', spoons: 1 },
  { id: 'cook', label: 'Cook', spoons: 2 },
  { id: 'shower', label: 'Shower', spoons: 2 },
  { id: 'clean', label: 'Clean', spoons: 3 },
]

/** Drag a grip with the mouse, press and hold on touch, or press Space on a grip and move it with the arrow keys. */
export const Activities: Story = {
  render: function ActivitiesStory () {
    const [items, setItems] = useState(ACTIVITIES)

    return (
      <div className='w-80'>
        <SortableList
          label='Activities'
          items={items}
          getId={(item) => item.id}
          onReorder={setItems}
          renderItem={(item) => (
            <Card className='flex flex-row items-center gap-2 p-2 ps-3'>
              <span className='flex-1 text-sm'>{item.label}</span>
              <span className='text-xs text-muted-foreground'>{item.spoons} spoons</span>
              <SortableHandle label={`Move ${item.label}`} />
            </Card>
          )}
        />
      </div>
    )
  },
}
