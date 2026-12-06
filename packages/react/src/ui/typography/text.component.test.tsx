import { render, screen } from '@testing-library/react'
import { Text } from './text.component'

describe('Text', () => {
  it('renders a paragraph with its tone and line clamp', () => {
    render(<Text tone='muted' lineClamp={2}>Body</Text>)

    const text = screen.getByText('Body')
    expect(text.tagName).toBe('P')
    expect(text).toHaveClass('text-muted-foreground', 'line-clamp-2')
  })

  it('renders the element of `as`, or the child with asChild', () => {
    render(<><Text as='span'>Inline</Text><Text asChild><strong>Name</strong></Text></>)

    expect(screen.getByText('Inline').tagName).toBe('SPAN')
    expect(screen.getByText('Name').tagName).toBe('STRONG')
  })
})
