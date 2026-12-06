import { render, screen } from '@testing-library/react'
import { Code } from './code.component'

describe('Code', () => {
  it('renders inline code', () => {
    render(<Code>npm test</Code>)

    expect(screen.getByText('npm test').tagName).toBe('CODE')
  })
})
