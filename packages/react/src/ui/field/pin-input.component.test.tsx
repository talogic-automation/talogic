import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from './field.component'
import { PinInput } from './pin-input.component'

describe('PinInput', () => {
  it('moves to the next cell as people type and reports the full code', async () => {
    const onComplete = jest.fn()
    render(<Field label='Code' error='The code is wrong.'><PinInput length={4} onComplete={onComplete} /></Field>)

    const group = screen.getByRole('group', { name: 'Code' })
    const first = screen.getByRole('textbox', { name: 'Digit 1 of 4' })

    expect(group).toBeInTheDocument()
    expect(first).toHaveAttribute('autocomplete', 'one-time-code')
    expect(first).toHaveAttribute('aria-invalid', 'true')

    await userEvent.click(first)
    await userEvent.keyboard('1x234')

    expect(screen.getByRole('textbox', { name: 'Digit 4 of 4' })).toHaveValue('4')
    expect(onComplete).toHaveBeenCalledWith('1234')
  })

  it('fills the cells from a paste and goes back with Backspace', async () => {
    const onValueChange = jest.fn()
    render(<PinInput aria-label='Code' length={4} onValueChange={onValueChange} />)

    const first = screen.getByRole('textbox', { name: 'Digit 1 of 4' })
    fireEvent.paste(first, { clipboardData: { getData: () => '98 7' } })

    expect(onValueChange).toHaveBeenLastCalledWith('987')
    expect(screen.getByRole('textbox', { name: 'Digit 4 of 4' })).toHaveFocus()

    await userEvent.keyboard('{Backspace}')

    expect(onValueChange).toHaveBeenLastCalledWith('98')
    expect(screen.getByRole('textbox', { name: 'Digit 3 of 4' })).toHaveFocus()
  })
})
