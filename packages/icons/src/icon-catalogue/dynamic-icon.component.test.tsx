import { render, screen } from '@testing-library/react'
import { DynamicIcon } from './dynamic-icon.component.tsx'
import { ICON_CATEGORIES, ICON_NAMES, ICONS } from './icon-catalogue.content.ts'
import { isIconName } from './icon-name.validator.ts'

const [first = ''] = ICON_NAMES

describe('DynamicIcon', () => {
  it('draws the icon with the given name', () => {
    render(<DynamicIcon name={first} title='Picked' size={20} />)

    expect(screen.getByRole('img', { name: 'Picked' })).toHaveAttribute('width', '20')
  })

  it('draws nothing for an unknown name', () => {
    const { container } = render(<DynamicIcon name='no-such-icon' />)

    expect(container).toBeEmptyDOMElement()
  })

  it('does not take object keys for icon names', () => {
    expect(isIconName('toString')).toBe(false)
    expect(isIconName(first)).toBe(true)
  })
})

describe('the catalogue', () => {
  it('lists every icon in one category', () => {
    const listed = Object.values(ICON_CATEGORIES).flat().sort()

    expect(listed).toEqual([...ICON_NAMES].sort())
    expect(Object.keys(ICONS).sort()).toEqual(listed)
  })
})
