import { render, screen } from '@testing-library/react'
import { Blockquote } from './blockquote.component'

describe('Blockquote', () => {
  it('renders a quotation', () => {
    render(<Blockquote cite='https://example.com'>Quoted</Blockquote>)

    expect(screen.getByText('Quoted').tagName).toBe('BLOCKQUOTE')
  })
})
