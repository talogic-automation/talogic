import { render, screen } from '@testing-library/react'
import { Timeline, TimelineItem } from './timeline.component'

describe('Timeline', () => {
  it('lists the events in order, each with its time', () => {
    render(
      <Timeline aria-label='History'>
        <TimelineItem title='Run finished' time='2 h ago' dateTime='2026-12-06T10:00:00Z' tone='success' />
        <TimelineItem title='Run started' description='By Ana' />
      </Timeline>,
    )

    const items = screen.getAllByRole('listitem')

    expect(screen.getByRole('list', { name: 'History' }).tagName).toBe('OL')
    expect(items[0]).toHaveTextContent('Run finished2 h ago')
    expect(items[0]?.querySelector('time')).toHaveAttribute('dateTime', '2026-12-06T10:00:00Z')
    expect(items[1]).toHaveTextContent('By Ana')
  })

  it('shows the icon marker in the tone colour', () => {
    render(<Timeline><TimelineItem title='Failed' tone='danger' icon={<svg data-testid='icon' />} /></Timeline>)

    expect(screen.getByTestId('icon').parentElement).toHaveClass('text-destructive')
  })
})
