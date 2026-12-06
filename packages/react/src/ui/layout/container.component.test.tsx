import { render, screen } from '@testing-library/react'
import { Container } from './container.component'

describe('Container', () => {
  it('centres its content at the width of its size', () => {
    render(<Container size='narrow'>Body</Container>)

    expect(screen.getByText('Body')).toHaveClass('mx-auto', 'max-w-3xl')
  })

  it('renders its child element with asChild', () => {
    render(<Container asChild><main>Page</main></Container>)

    expect(screen.getByRole('main')).toHaveAttribute('data-slot', 'container')
  })
})
