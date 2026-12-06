import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarGroup } from '@talogic/react'

const meta = {
  title:     'Primitives/Avatar',
  component: Avatar,
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** Initials on brand-soft, and an overlapping stack. */
export const Stack: Story = {
  render: () => (
    <div className='flex'>
      <Avatar className='border-2 border-card'><AvatarFallback>ER</AvatarFallback></Avatar>
      <Avatar className='-ms-2 border-2 border-card'><AvatarFallback className='bg-secondary text-foreground'>MK</AvatarFallback></Avatar>
      <Avatar className='-ms-2 border-2 border-card'><AvatarFallback className='bg-muted text-muted-foreground'>+3</AvatarFallback></Avatar>
    </div>
  ),
}

/** The three sizes: 24, 32 and 40 px. */
export const Sizes: Story = {
  render: () => (
    <div className='flex items-center gap-3'>
      <Avatar size='sm'><AvatarFallback>SM</AvatarFallback></Avatar>
      <Avatar size='md'><AvatarFallback>MD</AvatarFallback></Avatar>
      <Avatar size='lg'><AvatarFallback>LG</AvatarFallback></Avatar>
    </div>
  ),
}

/** AvatarGroup: five people, three shown, the rest as "+2". */
export const Group: Story = {
  render: () => (
    <AvatarGroup label='Members' max={3} size='lg'>
      {['AN', 'BR', 'CA', 'DI', 'EV'].map((initials) => <Avatar key={initials}><AvatarFallback>{initials}</AvatarFallback></Avatar>)}
    </AvatarGroup>
  ),
}
