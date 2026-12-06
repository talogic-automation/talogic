import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from '../field'
import { DateRangePicker } from './date-range-picker.component'

describe('DateRangePicker', () => {
  it('writes the range on the button and reports a new pick', async () => {
    const onValueChange = jest.fn()
    render(<Field label='Period'><DateRangePicker value={{ from: new Date(2026, 11, 1), to: new Date(2026, 11, 7) }} formatLocale='en-GB' onValueChange={onValueChange} /></Field>)

    const trigger = screen.getByRole('button', { name: 'Period' })

    expect(trigger).toHaveTextContent(/^1\s–\s7 Dec 2026$/u)

    await userEvent.click(trigger)
    await userEvent.click(screen.getByRole('button', { name: /December 10th, 2026/ }))

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ from: new Date(2026, 11, 1), to: new Date(2026, 11, 10) }))
  })

  it('picks a preset and closes', async () => {
    const onValueChange = jest.fn()
    const range = { from: new Date(2026, 10, 30), to: new Date(2026, 11, 6) }
    render(<DateRangePicker aria-label='Period' placeholder='Any time' presets={[{ label: 'Last 7 days', range }]} onValueChange={onValueChange} />)

    expect(screen.getByRole('button', { name: 'Period' })).toHaveTextContent('Any time')

    await userEvent.click(screen.getByRole('button', { name: 'Period' }))
    await userEvent.click(screen.getByRole('button', { name: 'Last 7 days' }))

    expect(onValueChange).toHaveBeenCalledWith(range)
    expect(screen.queryByRole('list', { name: 'Presets' })).not.toBeInTheDocument()
  })

  it('blocks the days outside min and max', async () => {
    render(<DateRangePicker aria-label='Period' value={{ from: new Date(2026, 11, 3) }} min={new Date(2026, 11, 2)} max={new Date(2026, 11, 20)} />)

    await userEvent.click(screen.getByRole('button', { name: 'Period' }))

    expect(screen.getByRole('button', { name: /December 1st, 2026/ })).toBeDisabled()
    expect(screen.getByRole('button', { name: /December 21st, 2026/ })).toBeDisabled()
  })
})
