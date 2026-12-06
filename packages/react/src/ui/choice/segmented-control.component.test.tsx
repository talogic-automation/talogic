import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SegmentedControl, SegmentedControlItem } from './segmented-control.component'

describe('SegmentedControl', () => {
  it('is a radio group with one chosen segment', async () => {
    const onValueChange = jest.fn()
    render(
      <SegmentedControl aria-label='View' defaultValue='day' onValueChange={onValueChange}>
        <SegmentedControlItem value='day'>Day</SegmentedControlItem>
        <SegmentedControlItem value='week'>Week</SegmentedControlItem>
      </SegmentedControl>,
    )

    expect(screen.getByRole('radiogroup', { name: 'View' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked()

    await userEvent.click(screen.getByRole('radio', { name: 'Week' }))

    expect(onValueChange).toHaveBeenCalledWith('week')
    expect(screen.getByRole('radio', { name: 'Week' })).toBeChecked()
  })
})
