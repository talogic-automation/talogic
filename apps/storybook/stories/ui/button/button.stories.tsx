import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlignCenter, AlignLeft, AlignRight, Play, Plus } from 'lucide-react'
import { Button, ButtonGroup, CopyButton, DropdownMenuItem, DropdownMenuSeparator, Input, SplitButton } from '@verogic/react'

const meta = {
  title:     'Primitives/Button',
  component: Button,
  args:      { children: 'Run now', variant: 'default', size: 'default', loading: false, disabled: false },
  argTypes:  {
    variant: { control: 'select', options: ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] },
    size:    { control: 'select', options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-sm', 'icon-xs'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** One button, driven by the controls. */
export const Playground: Story = {}

/** Every variant. One primary per view. */
export const Variants: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-2'>
      <Button>Primary</Button>
      <Button variant='secondary'>Secondary</Button>
      <Button variant='outline'>Outline</Button>
      <Button variant='ghost'>Ghost</Button>
      <Button variant='destructive'>Delete</Button>
      <Button variant='link'>Link</Button>
    </div>
  ),
}

/** Sizes, an icon button, disabled, and loading (the label stays). */
export const SizesAndStates: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-2'>
      <Button size='xs'>Extra small</Button>
      <Button size='sm'>Small</Button>
      <Button size='lg'>Large</Button>
      <Button size='icon' variant='outline' aria-label='Add'><Plus /></Button>
      <Button size='icon-xs' variant='ghost' aria-label='Add a row'><Plus /></Button>
      <Button><Play />Run flow</Button>
      <Button disabled>Disabled</Button>
      <Button loading>Running sample</Button>
    </div>
  ),
}

/** Buttons joined edge to edge: a view switch and a vertical zoom control. */
export const Groups: Story = {
  render: () => (
    <div className='flex flex-wrap items-start gap-6'>
      <ButtonGroup label='Alignment'>
        <Button variant='outline' size='icon' aria-label='Align left'><AlignLeft /></Button>
        <Button variant='outline' size='icon' aria-label='Align centre'><AlignCenter /></Button>
        <Button variant='outline' size='icon' aria-label='Align right'><AlignRight /></Button>
      </ButtonGroup>
      <ButtonGroup label='Period'>
        <Button variant='outline'>Day</Button>
        <Button variant='outline'>Week</Button>
        <Button variant='outline'>Month</Button>
      </ButtonGroup>
      <ButtonGroup label='Zoom' orientation='vertical'>
        <Button variant='outline' size='icon' aria-label='Zoom in'><Plus /></Button>
        <Button variant='outline' size='icon' aria-label='Zoom out'>−</Button>
      </ButtonGroup>
    </div>
  ),
}

/** A main action with a menu of related actions, in three variants. */
export const Split: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-4'>
      <SplitButton label='Save'>
        <DropdownMenuItem>Save as draft</DropdownMenuItem>
        <DropdownMenuItem>Save a copy</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Save as template</DropdownMenuItem>
      </SplitButton>
      <SplitButton label='Run' variant='secondary'>
        <DropdownMenuItem>Run with a sample</DropdownMenuItem>
        <DropdownMenuItem>Schedule…</DropdownMenuItem>
      </SplitButton>
      <SplitButton label='Export' variant='outline' size='sm'>
        <DropdownMenuItem>CSV</DropdownMenuItem>
        <DropdownMenuItem>JSON Lines</DropdownMenuItem>
      </SplitButton>
    </div>
  ),
}

/** A copy button beside a value, and one with text. The icon turns into a check mark for 2 s. */
export const Copy: Story = {
  render: () => (
    <div className='flex max-w-sm flex-col gap-3'>
      <div className='flex items-center gap-1'>
        <Input readOnly value='run_01HX4Z8K2Q' aria-label='Run id' className='font-mono' />
        <CopyButton value='run_01HX4Z8K2Q' label='Copy run id' />
      </div>
      <CopyButton value='https://verogic.app/share/42' variant='outline'>Copy link</CopyButton>
    </div>
  ),
}
