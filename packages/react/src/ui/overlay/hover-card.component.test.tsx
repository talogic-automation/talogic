import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card.component'

describe('HoverCard', () => {
  it('shows the card when the trigger gets focus', async () => {
    const user = userEvent.setup()
    render(
      <HoverCard openDelay={0}>
        <HoverCardTrigger href='/people/ana'>Ana</HoverCardTrigger>
        <HoverCardContent>Ana Souza, editor</HoverCardContent>
      </HoverCard>,
    )

    await user.tab()

    expect(await screen.findByText('Ana Souza, editor')).toHaveAttribute('data-slot', 'hover-card-content')
  })
})
