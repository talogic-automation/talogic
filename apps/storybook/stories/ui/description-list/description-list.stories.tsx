import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge, DescriptionItem, DescriptionList } from '@talogic/react'

const meta = {
  title:     'Primitives/Description list',
  component: DescriptionList,
  args:      { orientation: 'horizontal' },
  argTypes:  { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
} satisfies Meta<typeof DescriptionList>

export default meta
type Story = StoryObj<typeof meta>

/** The details of a run, as in a detail panel. */
export const Details: Story = {
  render: (args) => (
    <DescriptionList {...args} className='max-w-md'>
      <DescriptionItem term='Status'><Badge variant='success' dot>Completed</Badge></DescriptionItem>
      <DescriptionItem term='Recipe'>Supplier invoices</DescriptionItem>
      <DescriptionItem term='Records'>412</DescriptionItem>
      <DescriptionItem term='Started'>Today 07:00</DescriptionItem>
      <DescriptionItem term='Duration'>1 min 38 s</DescriptionItem>
    </DescriptionList>
  ),
}
