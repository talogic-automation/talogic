import { render, screen } from '@testing-library/react'
import { PasswordStrength } from './password-strength.component'

describe('PasswordStrength', () => {
  it('reports the score and its word', () => {
    render(<PasswordStrength score={2} label='Fair' />)

    const meter = screen.getByRole('meter', { name: 'Password strength' })

    expect(meter).toHaveAttribute('aria-valuenow', '2')
    expect(meter).toHaveAttribute('aria-valuetext', 'Fair')
  })
})
