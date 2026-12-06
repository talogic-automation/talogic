import type { Meta, StoryObj } from '@storybook/react-vite'
import { Check, Play, TriangleAlert, Upload } from 'lucide-react'
import { Timeline, TimelineItem } from '@talogic/react'

const meta = {
  title:     'Primitives/Timeline',
  component: Timeline,
} satisfies Meta<typeof Timeline>

export default meta
type Story = StoryObj<typeof meta>

/** The history of a run, with icon markers in status colours. */
export const Activity: Story = {
  render: () => (
    <Timeline aria-label='Run history' className='max-w-md'>
      <TimelineItem icon={<Check />} tone='success' title='Run finished' time='07:01' dateTime='2026-12-06T07:01' description='412 records saved.' />
      <TimelineItem icon={<TriangleAlert />} tone='warning' title='3 pages skipped' time='07:01' dateTime='2026-12-06T07:01' description='The table on pages 4 to 6 had no header.' />
      <TimelineItem icon={<Play />} tone='brand' title='Run started' time='07:00' dateTime='2026-12-06T07:00' />
      <TimelineItem icon={<Upload />} title='Ana uploaded invoices.pdf' time='06:58' dateTime='2026-12-06T06:58' />
    </Timeline>
  ),
}

/** Dot markers, for a quiet feed. */
export const Dots: Story = {
  render: () => (
    <Timeline aria-label='Changes' className='max-w-md'>
      <TimelineItem tone='brand' title='Price changed to €12' time='2 h ago' />
      <TimelineItem title='Name changed' time='Yesterday' />
      <TimelineItem title='Created' time='3 Dec' />
    </Timeline>
  ),
}
