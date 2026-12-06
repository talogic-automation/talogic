import { render } from '@testing-library/react'
import { IconSwap } from './icon-swap.component'

describe('IconSwap', () => {
  it('shows one icon and hides the other from assistive technology', () => {
    const { container, rerender } = render(<IconSwap swapped={false} from={<svg data-testid='from' />} to={<svg data-testid='to' />} />)
    const [from, to] = container.querySelectorAll('[data-state]')

    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
    expect(from).toHaveAttribute('data-state', 'shown')
    expect(to).toHaveAttribute('data-state', 'hidden')

    rerender(<IconSwap swapped from={<svg data-testid='from' />} to={<svg data-testid='to' />} />)

    expect(from).toHaveAttribute('data-state', 'hidden')
    expect(to).toHaveAttribute('data-state', 'shown')
  })
})
