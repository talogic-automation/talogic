import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FileList, type FileListItem } from './file-list.component'

const files: FileListItem[] = [
  { id: 'a', name: 'quote.pdf', size: 1_500_000 },
  { id: 'b', name: 'prices.xlsx', size: 20_000, progress: 40 },
  { id: 'c', name: 'huge.csv', size: 90_000_000, error: 'Too large' },
]

describe('FileList', () => {
  it('shows the size, the progress of an upload and the error of a failed file', () => {
    render(<FileList files={files} locale='en' aria-label='Files' />)

    const rows = screen.getAllByRole('listitem')

    expect(rows[0]).toHaveTextContent('quote.pdf1.5 MB')
    expect(screen.getByRole('progressbar', { name: 'prices.xlsx' })).toBeInTheDocument()
    expect(rows[2]).toHaveTextContent('Too large')
    expect(rows[2]).toHaveAttribute('data-invalid', 'true')
  })

  it('removes a file', async () => {
    const onRemove = jest.fn()
    render(<FileList files={files} onRemove={onRemove} />)

    await userEvent.click(screen.getByRole('button', { name: 'Remove huge.csv' }))

    expect(onRemove).toHaveBeenCalledWith(files[2])
  })
})
