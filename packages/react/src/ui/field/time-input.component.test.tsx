import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from './field.component'
import { TimeInput } from './time-input.component'

describe('TimeInput', () => {
  it('is a time input that takes the field label and focuses from its clock button', async () => {
    render(<Field label='Start'><TimeInput defaultValue='09:30' /></Field>)

    const input = screen.getByLabelText('Start')

    expect(input).toHaveAttribute('type', 'time')
    expect(input).toHaveValue('09:30')

    await userEvent.click(screen.getByRole('button', { name: 'Choose time' }))

    expect(input).toHaveFocus()
  })
})
