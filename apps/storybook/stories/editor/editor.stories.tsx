import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { RICH_TEXT_PRESETS, RichTextEditor } from '@talogic/editor'

const meta = {
  title:     'Editor/Rich text editor',
  component: RichTextEditor,
  args:      { 'aria-label': 'Note', 'tools': RICH_TEXT_PRESETS.standard, 'placeholder': 'Write something…' },
} satisfies Meta<typeof RichTextEditor>

export default meta
type Story = StoryObj<typeof meta>

const NOTE = `# Biology 101 — Cell structure

**Date:** 2026-12-06

## Key points

- Mitochondria make most of the cell's energy
- The nucleus holds the DNA
  - Nested point

## Action items

- [x] Read chapter 3
- [ ] Draw the cell diagram

> The cell is the smallest unit of life.

\`\`\`
ATP → ADP + energy
\`\`\`
`

/** The standard toolbar, on Markdown. The Markdown the editor writes shows under it. */
export const Standard: Story = {
  render: function StandardStory (args) {
    const [markdown, setMarkdown] = useState(NOTE)

    return (
      <div className='flex max-w-3xl flex-col gap-3'>
        <RichTextEditor {...args} value={markdown} onChange={setMarkdown} contentClassName='max-h-96' />
        <pre className='max-h-48 overflow-auto rounded-md bg-muted p-3 text-xs'>{markdown}</pre>
      </div>
    )
  },
}

/** Every tool, on HTML, which keeps underline, colour and alignment. Put the cursor in the table for its menu. */
export const Full: Story = {
  args: {
    tools:        RICH_TEXT_PRESETS.full,
    format:       'html',
    defaultValue: '<h2>Meeting notes</h2><p>Some <u>underlined</u>, <mark>highlighted</mark> and <span style="color: var(--color-blue-600)">blue</span> text.</p><table><tr><th>Owner</th><th>Task</th></tr><tr><td>Sam</td><td>Call the supplier</td></tr></table>',
  },
  render: (args) => <div className='max-w-4xl'><RichTextEditor {...args} contentClassName='max-h-96' /></div>,
}

/** The minimal toolbar, for a comment box. */
export const Minimal: Story = {
  args:   { tools: RICH_TEXT_PRESETS.minimal, defaultValue: 'Looks good, **ship it**.' },
  render: (args) => <div className='max-w-md'><RichTextEditor {...args} contentClassName='min-h-0 [&_.ProseMirror]:min-h-20' /></div>,
}

/** Read-only content: no toolbar. */
export const ReadOnly: Story = {
  args:   { editable: false, defaultValue: NOTE },
  render: (args) => <div className='max-w-3xl'><RichTextEditor {...args} /></div>,
}
