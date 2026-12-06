import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link, Text } from '@talogic/react'

const meta = {
  title: 'Primitives/Link',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/**
 * The three link variants. An inline link keeps its underline in running text. An external link opens a new tab, and
 * shows an icon and a hidden note for screen readers.
 */
export const Variants: Story = {
  render: () => (
    <div className='flex max-w-md flex-col gap-3'>
      <Text>Read the <Link href='#guide'>setup guide</Link> before you add a recipe.</Text>
      <Link href='#records' variant='standalone'>Open all records</Link>
      <Text size='sm' tone='muted'>© talogic · <Link href='#privacy' variant='muted'>Privacy</Link></Text>
      <Link href='https://tailwindcss.com' external>Tailwind CSS documentation</Link>
    </div>
  ),
}
