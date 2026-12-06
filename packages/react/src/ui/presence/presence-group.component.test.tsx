import { fireEvent, render, screen } from '@testing-library/react'
import { PresenceGroup } from './presence-group.component'

/** jsdom computes no animation, so these tests give each box one, as the stylesheet does in a browser. */
function withAnimation (name: string): () => void {
  const original = getComputedStyle
  globalThis.getComputedStyle = (element: Element) => ({ ...original(element), animationName: name, animationDuration: name === 'none' ? '0s' : '0.2s' })

  return () => { globalThis.getComputedStyle = original }
}

/**
 * Renders the group with one item per name.
 *
 * @param names - The items, in order.
 * @returns The group.
 */
function list (names: string[]) {
  return <PresenceGroup>{names.map((name) => <p key={name}>{name}</p>)}</PresenceGroup>
}

/**
 * The Presence box around an item.
 *
 * @param name - The item's text.
 * @returns The box.
 */
function boxOf (name: string): HTMLElement {
  return screen.getByText(name).parentElement as HTMLElement
}

describe('PresenceGroup', () => {
  it('does not animate the items of the first render', () => {
    render(list(['title', 'rate']))

    expect(boxOf('title').style.animationName).toBe('none')
    expect(boxOf('rate').style.animationName).toBe('none')
  })

  it('animates an added item in, at its place in the list', () => {
    const { rerender } = render(list(['title', 'rate']))

    rerender(list(['title', 'field', 'rate']))

    expect(boxOf('field')).toHaveAttribute('data-state', 'open')
    expect(boxOf('field').style.animationName).toBe('')
    expect(screen.getAllByText(/title|field|rate/).map((item) => item.textContent)).toEqual(['title', 'field', 'rate'])
  })

  it('keeps a removed item, in its place, until its exit animation ends', () => {
    const restore = withAnimation('expand-out')
    const { rerender } = render(list(['title', 'field', 'rate']))

    rerender(list(['title', 'rate']))
    const box = boxOf('field')
    expect(box).toHaveAttribute('data-state', 'closed')
    expect(screen.getAllByText(/title|field|rate/).map((item) => item.textContent)).toEqual(['title', 'field', 'rate'])

    fireEvent.animationEnd(box)
    expect(screen.queryByText('field')).not.toBeInTheDocument()
    restore()
  })

  it('removes an item at once when no stylesheet gives it an exit animation', () => {
    const { rerender } = render(list(['title', 'hook', 'rate']))

    rerender(list(['title', 'rate']))

    expect(screen.queryByText('hook')).not.toBeInTheDocument()
    expect(screen.getAllByText(/title|rate/).map((item) => item.textContent)).toEqual(['title', 'rate'])
  })

  it('animates the first items when initial is set', () => {
    render(<PresenceGroup initial><p key='title'>title</p></PresenceGroup>)

    expect(boxOf('title').style.animationName).toBe('')
  })
})
