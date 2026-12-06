import { render, screen } from '@testing-library/react'
import { Button } from './button.component'
import { ButtonGroup } from './button-group.component'

describe('ButtonGroup', () => {
  it('is a named group that joins its buttons', () => {
    render(<ButtonGroup label='Alignment'><Button>Left</Button><Button>Right</Button></ButtonGroup>)

    const group = screen.getByRole('group', { name: 'Alignment' })

    expect(group).toHaveAttribute('data-orientation', 'horizontal')
    expect(group).toHaveClass('flex-row')
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('stacks the buttons when vertical', () => {
    render(<ButtonGroup label='Zoom' orientation='vertical'><Button>In</Button><Button>Out</Button></ButtonGroup>)

    expect(screen.getByRole('group', { name: 'Zoom' })).toHaveAttribute('data-orientation', 'vertical')
  })
})
