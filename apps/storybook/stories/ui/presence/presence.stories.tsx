import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Presence, type PresenceAnimation } from '@talogic/react'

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
