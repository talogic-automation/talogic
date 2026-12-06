import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DropdownMenuItem } from '../menu'
import { SplitButton } from './split-button.component'

describe('SplitButton', () => {
  it('runs the main action and opens the other actions', async () => {
    const user = userEvent.setup()
    const onSave = jest.fn()
    const onDraft = jest.fn()
    render(<SplitButton label='Save' onClick={onSave}><DropdownMenuItem onSelect={onDraft}>Save as draft</DropdownMenuItem></SplitButton>)

    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(onSave).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'More actions' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Save as draft' }))
    expect(onDraft).toHaveBeenCalledTimes(1)
  })

  it('disables both halves', () => {
    render(<SplitButton label='Save' menuLabel='Más' disabled><DropdownMenuItem>Draft</DropdownMenuItem></SplitButton>)

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Más' })).toBeDisabled()
  })
})
