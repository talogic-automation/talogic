import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Editor } from '@tiptap/react'
import { RichTextEditor } from './rich-text-editor.component'

describe('RichTextEditor', () => {
  it('shows only the chosen tools, in a named toolbar', () => {
    render(<RichTextEditor aria-label='Note' tools={['bold', 'italic', '|', 'table']} defaultValue='Hello' />)

    const toolbar = screen.getByRole('toolbar', { name: 'Formatting' })
    const names = [...toolbar.querySelectorAll('button')].map((button) => button.getAttribute('aria-label'))

    expect(names).toEqual(['Bold', 'Italic', 'Table'])
    expect(screen.getByRole('textbox', { name: 'Note' })).toHaveTextContent('Hello')
  })

  it('reads Markdown and writes the change back as Markdown', async () => {
    const onChange = jest.fn()
    let editor: Editor | undefined
    render(<RichTextEditor aria-label='Note' tools={['bold']} defaultValue='# Today' onChange={onChange} onEditorReady={(ready) => { editor = ready }} />)

    expect(screen.getByRole('heading', { level: 1, name: 'Today' })).toBeInTheDocument()

    await waitFor(() => { expect(editor).toBeDefined() })
    act(() => { editor?.commands.setTextSelection({ from: 1, to: 6 }) })
    await userEvent.click(screen.getByRole('button', { name: 'Bold' }))

    await waitFor(() => { expect(onChange).toHaveBeenLastCalledWith(expect.stringMatching(/^# \*\*Today\*\*\s*$/)) })
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('takes translated labels', () => {
    render(<RichTextEditor tools={['undo']} labels={{ toolbar: 'Formatação', undo: 'Desfazer' }} />)

    expect(screen.getByRole('toolbar', { name: 'Formatação' })).toContainElement(screen.getByRole('button', { name: 'Desfazer' }))
  })

  it('hides the toolbar when read-only', () => {
    render(<RichTextEditor editable={false} defaultValue='Read me' />)

    expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()
  })
})
