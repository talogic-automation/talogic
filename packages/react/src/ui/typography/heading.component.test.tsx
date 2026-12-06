import { render, screen } from '@testing-library/react'
import { Heading } from './heading.component'

describe('Heading', () => {
  it('takes its element from the level and its look from the size', () => {
    render(<Heading level={3} size='h1'>Invoices</Heading>)

    expect(screen.getByRole('heading', { level: 3, name: 'Invoices' })).toHaveClass('type-h1')
  })

  it('uses the size of its level by default', () => {
    render(<Heading level={6}>Notes</Heading>)

    expect(screen.getByRole('heading', { level: 6 })).toHaveClass('type-h4')
  })
})
