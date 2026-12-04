import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from '../field'
import { TagsInput } from './tags-input.component'

const isMail = (tag: string) => /^[^@\s]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(tag)

describe('TagsInput', () => {
  it('adds tags on Enter and comma, inside a field', async () => {
    const onValueChange = jest.fn()
    render(<Field label='Keywords'><TagsInput onValueChange={onValueChange} /></Field>)

    await userEvent.type(screen.getByRole('textbox', { name: 'Keywords' }), 'quotes{Enter}renewals,')

    expect(onValueChange).toHaveBeenLastCalledWith(['quotes', 'renewals'])
    expect(screen.getByText('quotes')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Keywords' })).toHaveValue('')
  })

  it('adds every entry of a paste', () => {
    render(<TagsInput aria-label='To' />)

    fireEvent.paste(screen.getByRole('textbox', { name: 'To' }), { clipboardData: { getData: () => 'ana@pargic.com; bo@pargic.com' } })

    expect(screen.getByText('ana@pargic.com')).toBeInTheDocument()
    expect(screen.getByText('bo@pargic.com')).toBeInTheDocument()
  })

  it('keeps refused text in the input and marks it invalid', async () => {
    const onReject = jest.fn()
    render(<TagsInput aria-label='To' validate={isMail} onReject={onReject} />)
    const input = screen.getByRole('textbox', { name: 'To' })

    await userEvent.type(input, 'Тангрован{Enter}')

    expect(onReject).toHaveBeenCalledWith(['Тангрован'])
    expect(input).toHaveValue('Тангрован')
    expect(input).toHaveAttribute('aria-invalid', 'true')

    await userEvent.type(input, 'x')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('removes the last tag with two Backspaces, and any tag with its cross', async () => {
    render(<TagsInput aria-label='Tags' defaultValue={['a', 'b', 'c']} />)
    const input = screen.getByRole('textbox', { name: 'Tags' })

    await userEvent.click(input)
    await userEvent.keyboard('{Backspace}')
    expect(screen.getByText('c').closest('[data-slot=tag]')).toHaveAttribute('data-highlighted')
    await userEvent.keyboard('{Backspace}')
    expect(screen.queryByText('c')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Remove a' }))
    expect(screen.queryByText('a')).not.toBeInTheDocument()
    expect(screen.getByText('b')).toBeInTheDocument()
  })

  it('stops at max', async () => {
    render(<TagsInput aria-label='Tags' max={1} defaultValue={['one']} />)

    expect(screen.getByRole('textbox', { name: 'Tags' })).toHaveAttribute('readonly')
  })
})
