import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Editable } from './editable.component'

describe('Editable', () => {
  it('commits an edit with Enter', async () => {
    const onValueChange = jest.fn()
    render(<Editable defaultValue='Cook' editLabel='Activity name' onValueChange={onValueChange} />)

    await userEvent.click(screen.getByRole('button', { name: 'Activity name' }))
    const input = screen.getByRole('textbox', { name: 'Activity name' })
    await userEvent.clear(input)
    await userEvent.type(input, 'Bake{Enter}')

    expect(onValueChange).toHaveBeenCalledWith('Bake')
    expect(screen.getByRole('button', { name: 'Activity name' })).toHaveTextContent('Bake')
  })

  it('cancels an edit with Escape and opens with F2', async () => {
    const onValueChange = jest.fn()
    render(<Editable defaultValue='Cook' editLabel='Activity name' onValueChange={onValueChange} />)

    screen.getByRole('button', { name: 'Activity name' }).focus()
    await userEvent.keyboard('{F2}')
    await userEvent.type(screen.getByRole('textbox', { name: 'Activity name' }), 'ing{Escape}')

    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Activity name' })).toHaveTextContent('Cook')
  })
})
