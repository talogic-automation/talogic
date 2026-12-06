import { render, screen, within } from '@testing-library/react'
import { SortableHandle, SortableList } from './sortable-list.component'

const ACTIVITIES = [{ id: 'cook', label: 'Cook' }, { id: 'shower', label: 'Shower' }]

describe('SortableList', () => {
  it('renders each item with a named drag handle', () => {
    render(
      <SortableList
        label='Activities'
        items={ACTIVITIES}
        getId={(item) => item.id}
        onReorder={jest.fn()}
        renderItem={(item) => <div>{item.label}<SortableHandle label={`Move ${item.label}`} /></div>}
      />,
    )

    const items = within(screen.getByRole('list', { name: 'Activities' })).getAllByRole('listitem')

    expect(items.map((item) => item.textContent)).toEqual(['Cook', 'Shower'])
    expect(screen.getByRole('button', { name: 'Move Cook' })).toHaveAttribute('aria-roledescription', 'sortable')
  })

  it('refuses a handle outside a list', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => render(<SortableHandle />)).toThrow('SortableHandle must be inside a SortableList item.')
  })
})
