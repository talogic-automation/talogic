import type { Meta, StoryObj } from '@storybook/react-vite'
import { Blockquote, Code, Heading, Text } from '@talogic/react'

const meta = {
  title: 'Primitives/Typography',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** The heading sizes. The level gives the outline and the size gives the look, so they can differ. */
export const Headings: Story = {
  render: () => (
    <div className='flex flex-col gap-3'>
      <Heading level={1} size='display'>Display</Heading>
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>
      <Heading level={4}>Heading 4</Heading>
      <Heading level={2} size='h4'>A level 2 heading with the h4 look</Heading>
    </div>
  ),
}

/** Body text in its sizes, tones and weights, with truncation and a line clamp. */
export const Texts: Story = {
  render: () => (
    <div className='flex max-w-md flex-col gap-3'>
      <Text size='lead'>Lead text opens a page or a section.</Text>
      <Text>Body text is 14 px. Run <Code>npm test</Code> before you push.</Text>
      <Text size='sm' tone='muted'>Small muted text gives secondary detail.</Text>
      <Text size='xs' weight='medium' tone='brand'>Extra-small brand text</Text>
      <div className='flex gap-3'>
        <Text as='span' tone='success'>Saved</Text>
        <Text as='span' tone='warning'>Pending</Text>
        <Text as='span' tone='danger'>Failed</Text>
        <Text as='span' tone='info'>Queued</Text>
      </div>
      <Text truncate className='w-48'>A long supplier name that does not fit on one line</Text>
      <Text lineClamp={2} className='w-64'>
        A long description cut after two lines. The rest of the text stays in the document, so people can copy it, and
        screen readers read all of it.
      </Text>
      <Blockquote>Good tools stay out of the way.</Blockquote>
    </div>
  ),
}
