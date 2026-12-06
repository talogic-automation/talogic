import { render, screen } from '@testing-library/react'
import { VisuallyHidden } from './visually-hidden.component'

describe('VisuallyHidden', () => {
  it('keeps the text in the accessible name', () => {
    render(<button type='button'><span aria-hidden='true'>×</span><VisuallyHidden>Close</VisuallyHidden></button>)

    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('hides its child with asChild', () => {
    render(<VisuallyHidden asChild><h2>Filters</h2></VisuallyHidden>)

    expect(screen.getByRole('heading', { name: 'Filters' })).toHaveStyle({ position: 'absolute' })
  })
})
