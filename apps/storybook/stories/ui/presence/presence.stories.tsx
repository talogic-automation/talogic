import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Presence, type PresenceAnimation, PresenceGroup } from '@talogic/react'

const meta = {
  title:      'Primitives/Presence',
  component:  Presence,
  parameters: {
    docs: {
      description: {
        component: 'Shows and hides a box with an enter and an exit animation. The box leaves the DOM only after its exit animation ends. Overlays (dialogs, popovers, menus) already animate themselves: use Presence for content that appears in place.',
      },
    },
  },
  args: { present: true },
} satisfies Meta<typeof Presence>

export default meta
type Story = StoryObj<typeof meta>

/** The three motions. Toggle them to see the enter and the exit. */
export const Animations: Story = {
  render: function AnimationsStory () {
    const [present, setPresent] = useState(true)

    return (
      <div className='flex flex-col gap-4'>
        <Button className='w-fit' onClick={() => { setPresent((value) => !value) }}>{present ? 'Hide' : 'Show'}</Button>
        <div className='grid h-32 grid-cols-3 gap-4'>
          {(['fade', 'scale', 'drop'] as PresenceAnimation[]).map((animation) => (
            <Presence key={animation} present={present} animation={animation} className='grid place-items-center rounded-lg bg-brand-soft font-medium text-brand-text'>
              {animation}
            </Presence>
          ))}
        </div>
      </div>
    )
  },
}

/** PresenceGroup around a list: an added field grows into place and pushes the fields under it down; a removed one shrinks away. The fields of the first render do not animate. */
export const ListOfFields: Story = {
  render: function ListOfFieldsStory () {
    const [fields, setFields] = useState(['title', 'rate'])
    const [next, setNext] = useState(1)

    return (
      <div className='flex w-96 flex-col gap-3'>
        <Button className='w-fit' onClick={() => { setFields((current) => [...current, `field ${next}`]); setNext((value) => value + 1) }}>Add field</Button>
        <div className='flex flex-col'>
          <PresenceGroup>
            {fields.map((field) => (
              <div key={field} className='pb-3'>
                <div className='flex items-center justify-between rounded-lg border border-border p-4'>
                  <span className='font-medium'>{field}</span>
                  <Button variant='ghost' size='sm' onClick={() => { setFields((current) => current.filter((name) => name !== field)) }}>Remove</Button>
                </div>
              </div>
            ))}
          </PresenceGroup>
        </div>
      </div>
    )
  },
}
