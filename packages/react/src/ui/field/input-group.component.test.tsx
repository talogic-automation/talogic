import { render, screen } from '@testing-library/react'
import { Field } from './field.component'
import { Input } from './input.component'
import { InputAddon, InputGroup } from './input-group.component'

describe('InputGroup', () => {
  it('joins add-ons to an input that keeps its field label', () => {
    render(<Field label='Weight'><InputGroup><Input /><InputAddon>kg</InputAddon></InputGroup></Field>)

    expect(screen.getByRole('textbox', { name: 'Weight' }).closest('[data-slot=input-group]')).toHaveTextContent('kg')
  })
})

describe('Input', () => {
  it('shows an interactive end element', () => {
    render(<Input aria-label='Search' endElement={<button type='button'>Clear</button>} />)

    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveClass('pe-(--control-h)')
    expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument()
  })
})
