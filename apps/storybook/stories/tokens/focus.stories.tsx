import type { Meta, StoryObj } from '@storybook/react-vite'
import { MoreVertical, RefreshCw, X } from 'lucide-react'
import { Button, Checkbox, Tabs, TabsList, TabsTrigger } from '@verogic/react'

const meta = {
  title: 'Foundations/Focus',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/**
 * Every focus mark in one place. Click into the page, then press Tab to move through it: a mouse click shows only the
 * short press tint, and the keyboard shows the focus. Buttons grow a tint of their label colour. Borderless buttons
 * add a thin outline, outline buttons a darker border and filled buttons a ring. A pill tab shows a ring, an
 * underline tab a soft brand tint, and an outline tab card fades from the accent at its cap into the card colour.
 * The checkbox gets a soft halo.
 */
export const States: Story = {
  render: () => (
    <div className='flex flex-col gap-8'>
      <div className='flex flex-wrap items-center gap-3'>
        <Button>Save</Button>
        <Button variant='secondary'>Duplicate</Button>
        <Button variant='outline'>1–100 of 698</Button>
        <Button variant='ghost'>Cancel</Button>
        <Button variant='destructive'>Delete</Button>
        <Button variant='link'>Learn more</Button>
      </div>
      <div className='flex items-center gap-1'>
        <Checkbox aria-label='Select all' className='mx-2' />
        <Button variant='ghost' size='icon-sm' aria-label='Refresh'><RefreshCw /></Button>
        <Button variant='ghost' size='icon-sm' aria-label='More'><MoreVertical /></Button>
        <Button variant='ghost' size='icon-sm' aria-label='Dismiss all'><X /></Button>
      </div>
      {(['pill', 'underline', 'outline'] as const).map((variant) => (
        <Tabs key={variant} defaultValue='inbox'>
          <TabsList variant={variant}>
            <TabsTrigger value='inbox'>Inbox</TabsTrigger>
            <TabsTrigger value='drafts'>Drafts</TabsTrigger>
            <TabsTrigger value='sent'>Sent</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  ),
}
