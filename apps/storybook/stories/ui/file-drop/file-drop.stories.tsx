import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, FileDropOverlay, usePageDrop } from '@talogic/react'

const meta = {
  title:      'Primitives/File drop',
  parameters: {
    docs: {
      description: {
        component: 'The whole window takes a file drop: `usePageDrop` listens on the window and `FileDropOverlay` covers the page in a portal while files are over it. Drag a file from your desktop onto this page.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Drag files onto the page. PDF and spreadsheet files are accepted; the rest are listed as refused. */
export const PageDrop: Story = {
  render: function PageDropStory () {
    const [files, setFiles] = useState<{ name: string, accepted: boolean }[]>([])
    const { isOver, isAccepted } = usePageDrop({
      accept: '.pdf,.xlsx,.csv,application/pdf,text/csv',
      onDrop: (accepted, rejected) => {
        setFiles([...accepted.map((file) => ({ name: file.name, accepted: true })), ...rejected.map((file) => ({ name: file.name, accepted: false }))])
      },
    })

    return (
      <div className='flex flex-col gap-3'>
        <p className='m-0 text-muted-foreground'>Drag a PDF or a spreadsheet anywhere onto this page.</p>
        <ul className='m-0 flex flex-col gap-1 p-0'>
          {files.map((file) => <li key={file.name} className='list-none'>{file.accepted ? '✓' : '✕'} {file.name}</li>)}
        </ul>
        <FileDropOverlay open={isOver} accepted={isAccepted} title='Drop the quote to upload it' description='PDF, XLSX or CSV, up to 20 MB.' />
      </div>
    )
  },
}

/** The overlay without a drag, accepted and refused. It closes after three seconds. */
export const Preview: Story = {
  render: function PreviewStory () {
    const [state, setState] = useState<'closed' | 'accepted' | 'rejected'>('closed')
    const show = (next: 'accepted' | 'rejected') => {
      setState(next)
      setTimeout(() => { setState('closed') }, 3000)
    }

    return (
      <div className='flex gap-2'>
        <Button onClick={() => { show('accepted') }}>Show accepted</Button>
        <Button variant='outline' onClick={() => { show('rejected') }}>Show refused</Button>
        <FileDropOverlay open={state !== 'closed'} accepted={state === 'accepted'} title='Drop the quote to upload it' description='PDF, XLSX or CSV, up to 20 MB.' />
      </div>
    )
  },
}
