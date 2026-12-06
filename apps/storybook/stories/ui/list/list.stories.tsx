/* eslint-disable jsx-a11y/anchor-has-content -- with asChild, ListItem fills each link with the row content. */
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, ChevronRight, Lock, Palette } from 'lucide-react'
import { Avatar, AvatarFallback, Badge, List, ListItem } from '@talogic/react'

const meta = {
  title:     'Primitives/List',
  component: List,
} satisfies Meta<typeof List>

export default meta
type Story = StoryObj<typeof meta>

/** People with an avatar, a role and a status. */
export const People: Story = {
  render: () => (
    <List dividers aria-label='Members' className='max-w-md'>
      <ListItem start={<Avatar><AvatarFallback>AN</AvatarFallback></Avatar>} title='Ana Nunes' description='ana@example.com' end={<Badge variant='brand'>Owner</Badge>} />
      <ListItem start={<Avatar><AvatarFallback>BR</AvatarFallback></Avatar>} title='Bruno Reis' description='bruno@example.com' end='Editor' />
      <ListItem start={<Avatar><AvatarFallback>CA</AvatarFallback></Avatar>} title='Carla Alves' description='carla@example.com' end='Viewer' />
    </List>
  ),
}

/** A settings list: each row is a link. */
export const Links: Story = {
  render: () => (
    <List aria-label='Settings' className='max-w-md'>
      <ListItem start={<Bell />} title='Notifications' description='Email and push' end={<ChevronRight className='size-4' />} asChild><a href='#notifications' /></ListItem>
      <ListItem start={<Palette />} title='Appearance' description='Theme and density' end={<ChevronRight className='size-4' />} asChild><a href='#appearance' /></ListItem>
      <ListItem start={<Lock />} title='Security' description='Password and two-step sign-in' end={<ChevronRight className='size-4' />} asChild><a href='#security' /></ListItem>
    </List>
  ),
}
