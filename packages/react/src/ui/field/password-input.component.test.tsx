import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from './field.component'
import { PasswordInput } from './password-input.component'

describe('PasswordInput', () => {
  it('hides the password until its button shows it', async () => {
    render(<Field label='Master password'><PasswordInput /></Field>)

    const input = screen.getByLabelText('Master password')

    expect(input).toHaveAttribute('type', 'password')

    await userEvent.click(screen.getByRole('button', { name: 'Show password' }))

    expect(input).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true')
  })
})
