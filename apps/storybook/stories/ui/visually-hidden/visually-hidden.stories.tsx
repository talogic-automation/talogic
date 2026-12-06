import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, VisuallyHidden } from '@talogic/react'
import { Trash2 } from 'lucide-react'

const meta = {
  title: 'Primitives/Visually hidden',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/**
 * The hidden text names the icon button for screen readers. Nothing shows on screen, but the accessible name is
 * "Delete invoice 2026-114".
 */
export const IconButtonName: Story = {
  render: () => (
    <Button variant='ghost' size='icon'>
      <Trash2 aria-hidden='true' />
      <VisuallyHidden>Delete invoice 2026-114</VisuallyHidden>
    </Button>
  ),
}
