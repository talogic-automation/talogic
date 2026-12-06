import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from '../field'
import { DatePicker } from './date-picker.component'

describe('DatePicker', () => {
  it('opens the calendar on the chosen month and reports the picked day', async () => {
    const onValueChange = jest.fn()
    render(<Field label='Day'><DatePicker value={new Date(2026, 11, 6)} formatLocale='en-GB' onValueChange={onValueChange} /></Field>)

    const trigger = screen.getByRole('button', { name: 'Day' })

    expect(trigger).toHaveTextContent('6 Dec 2026')

    await userEvent.click(trigger)
    await userEvent.click(screen.getByRole('button', { name: /December 4th, 2026/ }))

    expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 11, 4))
  })
})
