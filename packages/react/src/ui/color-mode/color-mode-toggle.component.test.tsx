import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ColorModeToggle } from './color-mode-toggle.component'

describe('ColorModeToggle', () => {
  it('asks for the dark scheme from the light scheme', async () => {
    const onSchemeChange = jest.fn()
    render(<ColorModeToggle scheme='light' onSchemeChange={onSchemeChange} />)
    const toggle = screen.getByRole('button', { name: 'Dark mode' })

    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(toggle)
    expect(onSchemeChange).toHaveBeenCalledWith('dark')
  })

  it('shows as pressed in the dark scheme and takes a translated label', async () => {
    const onSchemeChange = jest.fn()
    render(<ColorModeToggle scheme='dark' onSchemeChange={onSchemeChange} label='Modo escuro' />)
    const toggle = screen.getByRole('button', { name: 'Modo escuro' })

    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toggle)
    expect(onSchemeChange).toHaveBeenCalledWith('light')
  })
})
