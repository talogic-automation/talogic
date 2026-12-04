import { act, render, screen } from '@testing-library/react'
import { FileDropOverlay } from './file-drop-overlay.component'
import { type PageDropOptions, usePageDrop } from './page-drop.hook'

/**
 * Fires a drag event on the window with the given files, as a browser does.
 *
 * @param type - The drag event type.
 * @param files - The dragged files.
 */
function drag (type: 'dragenter' | 'dragleave' | 'drop', files: File[]): void {
  const event = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperty(event, 'dataTransfer', {
    value: { types: ['Files'], files, items: files.map((file) => ({ kind: 'file', type: file.type })) },
  })
  act(() => {
    dispatchEvent(event)
  })
}

function Upload (props: PageDropOptions) {
  const { isOver, isAccepted } = usePageDrop(props)

  return <FileDropOverlay open={isOver} accepted={isAccepted} title='Drop the quote to upload it' />
}

const pdf = new File(['%PDF'], 'quote.pdf', { type: 'application/pdf' })
const text = new File(['hi'], 'notes.txt', { type: 'text/plain' })

describe('usePageDrop with FileDropOverlay', () => {
  it('opens while files are over the window and closes when the last entry leaves', () => {
    render(<Upload onDrop={jest.fn()} />)
    const overlay = document.querySelector('[data-slot=file-drop-overlay]')

    expect(overlay).toHaveAttribute('data-state', 'closed')
    drag('dragenter', [pdf])
    drag('dragenter', [pdf])
    expect(overlay).toHaveAttribute('data-state', 'accepted')
    expect(screen.getByRole('status')).toHaveTextContent('Drop the quote to upload it')

    drag('dragleave', [pdf])
    expect(overlay).toHaveAttribute('data-state', 'accepted')
    drag('dragleave', [pdf])
    expect(overlay).toHaveAttribute('data-state', 'closed')
  })

  it('shows the refusal when the dragged types fail the accept list', () => {
    render(<Upload onDrop={jest.fn()} accept='application/pdf' />)

    drag('dragenter', [text])

    expect(document.querySelector('[data-slot=file-drop-overlay]')).toHaveAttribute('data-state', 'rejected')
    expect(screen.getByRole('status')).toHaveTextContent('These files cannot be uploaded here')
  })

  it('splits the dropped files by the accept list', () => {
    const onDrop = jest.fn()
    render(<Upload onDrop={onDrop} accept='.pdf' />)

    drag('dragenter', [pdf, text])
    drag('drop', [pdf, text])

    expect(onDrop).toHaveBeenCalledWith([pdf], [text])
    expect(document.querySelector('[data-slot=file-drop-overlay]')).toHaveAttribute('data-state', 'closed')
  })

  it('ignores drags while disabled', () => {
    const onDrop = jest.fn()
    render(<Upload onDrop={onDrop} disabled />)

    drag('dragenter', [pdf])
    drag('drop', [pdf])

    expect(onDrop).not.toHaveBeenCalled()
  })
})
