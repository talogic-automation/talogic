import { fireEvent, render, screen } from '@testing-library/react'
import { Presence } from './presence.component'

/** jsdom computes no animation, so these tests give the box one, as the stylesheet does in a browser. */
function withAnimation (name: string): () => void {
  const original = getComputedStyle
  globalThis.getComputedStyle = (element: Element) => ({ ...original(element), animationName: name, animationDuration: name === 'none' ? '0s' : '0.2s' })

  return () => { globalThis.getComputedStyle = original }
}

describe('Presence', () => {
  it('mounts the content open and keeps it until the exit animation ends', () => {
    const restore = withAnimation('fade-out')
    const { rerender } = render(<Presence present animation='drop'>Filters</Presence>)
    const box = screen.getByText('Filters')

    expect(box).toHaveAttribute('data-state', 'open')

    rerender(<Presence present={false} animation='drop'>Filters</Presence>)
    expect(box).toHaveAttribute('data-state', 'closed')
    expect(box).toBeInTheDocument()

    fireEvent.animationEnd(box)
    expect(screen.queryByText('Filters')).not.toBeInTheDocument()
    restore()
  })

  it('leaves at once when there is no exit animation', () => {
    const restore = withAnimation('none')
    const { rerender } = render(<Presence present>Notice</Presence>)

    rerender(<Presence present={false}>Notice</Presence>)

    expect(screen.queryByText('Notice')).not.toBeInTheDocument()
    restore()
  })

  it('hides the content instead of removing it when unmountOnExit is false', () => {
    const restore = withAnimation('fade-out')
    const { rerender } = render(<Presence present unmountOnExit={false}>Details</Presence>)

    rerender(<Presence present={false} unmountOnExit={false}>Details</Presence>)
    fireEvent.animationEnd(screen.getByText('Details'))

    expect(screen.getByText('Details')).not.toBeVisible()
    restore()
  })

  it('renders nothing before it is first shown', () => {
    render(<Presence present={false}>Later</Presence>)

    expect(screen.queryByText('Later')).not.toBeInTheDocument()
  })
})

describe('Presence initial and expand', () => {
  it('skips the enter animation on the first render when initial is false, and plays the exit', () => {
    const restore = withAnimation('fade-out')
    const { rerender } = render(<Presence present initial={false}>Row</Presence>)
    const box = screen.getByText('Row')

    expect(box.style.animationName).toBe('none')

    rerender(<Presence present={false} initial={false}>Row</Presence>)
    expect(box.style.animationName).toBe('')
    restore()
  })

  it('gives the expand keyframes the height of the content', () => {
    render(<Presence present animation='expand'>Field</Presence>)

    expect(screen.getByText('Field').style.getPropertyValue('--presence-height')).toMatch(/^\d+px$/)
  })

  it('reports when the box has left', () => {
    const restore = withAnimation('fade-out')
    const onExitComplete = jest.fn()
    const { rerender } = render(<Presence present onExitComplete={onExitComplete}>Notice</Presence>)

    rerender(<Presence present={false} onExitComplete={onExitComplete}>Notice</Presence>)
    expect(onExitComplete).not.toHaveBeenCalled()

    fireEvent.animationEnd(screen.getByText('Notice'))
    expect(onExitComplete).toHaveBeenCalledTimes(1)
    restore()
  })
})
