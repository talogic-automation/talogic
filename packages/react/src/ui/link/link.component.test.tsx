import { render, screen } from '@testing-library/react'
import { Link } from './link.component'

describe('Link', () => {
  it('renders a styled anchor', () => {
    render(<Link href='/docs' variant='standalone'>Docs</Link>)

    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link).toHaveAttribute('href', '/docs')
    expect(link).not.toHaveAttribute('target')
  })

  it('opens an external link in a new tab and says so', () => {
    render(<Link href='https://example.com' external externalLabel='(abre numa nova aba)'>Example</Link>)

    const link = screen.getByRole('link', { name: 'Example (abre numa nova aba)' })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('styles the child with asChild', () => {
    render(<Link asChild external><a href='/route'>Route</a></Link>)

    const link = screen.getByRole('link', { name: 'Route (opens in a new tab)' })
    expect(link).toHaveAttribute('data-slot', 'link')
  })
})
