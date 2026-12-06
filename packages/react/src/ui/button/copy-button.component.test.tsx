import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CopyButton } from './copy-button.component'

describe('CopyButton', () => {
  afterEach(() => { jest.useRealTimers() })

  it('copies the value, says so, and resets after 2 s', async () => {
    jest.useFakeTimers()
    const user = userEvent.setup({ advanceTimers: (ms) => { jest.advanceTimersByTime(ms) } })
    const onCopy = jest.fn()
    render(<CopyButton value='run-42' onCopy={onCopy} />)

    await user.click(screen.getByRole('button', { name: 'Copy' }))

    await expect(navigator.clipboard.readText()).resolves.toBe('run-42')
    expect(onCopy).toHaveBeenCalledWith('run-42')
    expect(screen.getByRole('status')).toHaveTextContent('Copied')

    await act(async () => { await jest.advanceTimersByTimeAsync(2000) })
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('reports a refused clipboard write', async () => {
    const user = userEvent.setup()
    const onError = jest.fn()
    jest.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'))
    render(<CopyButton value='x' label='Copy id' onError={onError} />)

    await user.click(screen.getByRole('button', { name: 'Copy id' }))

    expect(onError).toHaveBeenCalledWith(new Error('denied'))
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('shows its text beside the icon', () => {
    render(<CopyButton value='x'>Copy link</CopyButton>)

    expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument()
  })
})
