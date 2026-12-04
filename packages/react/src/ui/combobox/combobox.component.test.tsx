import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Field } from '../field'
import { Combobox } from './combobox.component'
import type { ComboboxOption } from './combobox-option.contract'

const products: ComboboxOption[] = [
  { value: 'pargic', label: 'pargic', description: 'Web automation' },
  { value: 'daygic', label: 'daygic', description: 'Day capture' },
  { value: 'loomgic', label: 'loomgic', description: 'Weaving' },
]

const contacts: ComboboxOption[] = [
  { value: 'ana@pargic.com', label: 'Ana Souza', description: 'ana@pargic.com' },
  { value: 'bo@pargic.com', label: 'Bo Lind', description: 'bo@pargic.com' },
]

const asMail = (text: string): ComboboxOption | null => (/^[^@\s]+@[^\s@][^\s.@]*\.[^\s@]+$/.test(text) ? { value: text, label: text } : null)

describe('Combobox', () => {
  it('filters eager options as the person types and picks one with the keyboard', async () => {
    const onValueChange = jest.fn()
    render(<Field label='Product'><Combobox options={products} onValueChange={onValueChange} /></Field>)
    const input = screen.getByRole('combobox', { name: 'Product' })

    await userEvent.type(input, 'day')

    expect(screen.getByRole('option', { name: /daygic/ })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /pargic/ })).not.toBeInTheDocument()

    await userEvent.keyboard('{Enter}')

    expect(onValueChange).toHaveBeenCalledWith(products[1])
    expect(input).toHaveValue('daygic')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('clears a single choice', async () => {
    const onValueChange = jest.fn()
    render(<Combobox aria-label='Product' options={products} defaultValue={products[0]} onValueChange={onValueChange} />)

    await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

    expect(onValueChange).toHaveBeenCalledWith(null)
    expect(screen.getByRole('combobox', { name: 'Product' })).toHaveValue('')
  })

  it('searches lazily and turns an unknown address into a tag', async () => {
    const loadOptions = jest.fn((query: string) => Promise.resolve(contacts.filter((contact) => contact.label.toLowerCase().includes(query.toLowerCase()))))
    const onValueChange = jest.fn()
    render(<Combobox multiple aria-label='To' loadOptions={loadOptions} debounceMs={0} createOption={asMail} onValueChange={onValueChange} />)
    const input = screen.getByRole('combobox', { name: 'To' })

    await userEvent.type(input, 'an')
    await userEvent.click(await screen.findByRole('option', { name: /Ana Souza/ }))

    expect(onValueChange).toHaveBeenLastCalledWith([contacts[0]])
    expect(screen.getByText('Ana Souza').closest('[data-slot=tag]')).toBeInTheDocument()
    expect(input).toHaveValue('')

    await userEvent.type(input, 'cy@pargic.com')
    await userEvent.click(await screen.findByRole('option', { name: 'Use "cy@pargic.com"' }))

    expect(onValueChange).toHaveBeenLastCalledWith([contacts[0], { value: 'cy@pargic.com', label: 'cy@pargic.com' }])
  })

  it('offers nothing to create for text that createOption refuses', async () => {
    render(<Combobox multiple aria-label='To' loadOptions={() => Promise.resolve([])} debounceMs={0} createOption={asMail} />)

    await userEvent.type(screen.getByRole('combobox', { name: 'To' }), 'Тангрован')

    expect(await screen.findByText('No results')).toBeInTheDocument()
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
  })

  it('removes the last tag with two Backspaces', async () => {
    const onValueChange = jest.fn()
    render(<Combobox multiple aria-label='Products' options={products} defaultValue={products.slice(0, 2)} onValueChange={onValueChange} />)

    await userEvent.click(screen.getByRole('combobox', { name: 'Products' }))
    await userEvent.keyboard('{Backspace}')
    expect(onValueChange).not.toHaveBeenCalled()
    await userEvent.keyboard('{Backspace}')

    await waitFor(() => { expect(onValueChange).toHaveBeenCalledWith([products[0]]) })
  })

  it('reports a failed search', async () => {
    render(<Combobox aria-label='Contact' loadOptions={() => Promise.reject(new Error('offline'))} debounceMs={0} />)

    await userEvent.type(screen.getByRole('combobox', { name: 'Contact' }), 'a')

    expect(await screen.findByText('The search failed. Try again.')).toBeInTheDocument()
  })
})
