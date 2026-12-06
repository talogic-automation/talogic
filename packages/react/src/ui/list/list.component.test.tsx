import { render, screen } from '@testing-library/react'
import { List, ListItem } from './list.component'

describe('List', () => {
  it('shows the title, the description and the end slot of each item', () => {
    render(
      <List aria-label='Members'>
        <ListItem title='Ana' description='Owner' end='2 h ago' />
        <ListItem title='Bruno' />
      </List>,
    )

    const items = screen.getAllByRole('listitem')

    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('AnaOwner2 h ago')
  })

  it('makes the whole row the child link with asChild', () => {
    // eslint-disable-next-line jsx-a11y/anchor-has-content -- ListItem fills the link with the row content.
    render(<List><ListItem title='Cook' description='Daily' asChild><a href='/cook' /></ListItem></List>)

    const link = screen.getByRole('link', { name: 'Cook Daily' })

    expect(link).toHaveAttribute('href', '/cook')
    expect(link).toHaveClass('cursor-pointer')
  })

  it('draws lines between items with dividers', () => {
    render(<List dividers><ListItem title='One' /></List>)

    expect(screen.getByRole('list')).toHaveClass('divide-y')
  })
})
