import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from './field.component'
import { NumberInput } from './number-input.component'

describe('NumberInput', () => {
  it('steps with its buttons and stops at the bounds', async () => {
    const onValueChange = jest.fn()
    render(<Field label='Spoons'><NumberInput defaultValue={9} max={10} onValueChange={onValueChange} /></Field>)

    const input = screen.getByRole('spinbutton', { name: 'Spoons' })
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }))

    expect(input).toHaveValue('10')
    expect(input).toHaveAttribute('aria-valuenow', '10')
    expect(onValueChange).toHaveBeenLastCalledWith(10)
    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled()

    await userEvent.click(screen.getByRole('button', { name: 'Decrease' }))

    expect(input).toHaveValue('9')
  })

  it('steps with the arrow keys without float noise', async () => {
    render(<NumberInput aria-label='Ratio' defaultValue={0.1} step={0.1} />)

    const input = screen.getByRole('spinbutton', { name: 'Ratio' })
    input.focus()
    await userEvent.keyboard('{ArrowUp}{ArrowUp}')

    expect(input).toHaveValue('0.3')
  })

  it('commits typed text on blur, clamped to the bounds', async () => {
    const onValueChange = jest.fn()
    render(<NumberInput aria-label='Pain' min={0} max={10} onValueChange={onValueChange} />)

    const input = screen.getByRole('spinbutton', { name: 'Pain' })
    await userEvent.type(input, '14')

    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.blur(input)

    expect(input).toHaveValue('10')
    expect(onValueChange).toHaveBeenCalledWith(10)
  })

  it('shows the controlled value and reports an empty input as null', async () => {
    const onValueChange = jest.fn()
    render(<NumberInput aria-label='Used' value={3} onValueChange={onValueChange} />)

    const input = screen.getByRole('spinbutton', { name: 'Used' })
    await userEvent.clear(input)
    fireEvent.blur(input)

    expect(onValueChange).toHaveBeenCalledWith(null)
    expect(input).toHaveValue('3')
  })
})
