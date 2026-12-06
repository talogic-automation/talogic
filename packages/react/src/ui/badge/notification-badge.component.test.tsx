import { render, screen } from '@testing-library/react'
import { NotificationBadge } from './notification-badge.component'

function count (): HTMLElement | null {
  return document.querySelector('[data-slot=notification-count]')
}

describe('NotificationBadge', () => {
  it('shows the count, hidden from screen readers, and the label for them', () => {
    render(<NotificationBadge count={3} label='3 unread'><button type='button'>Inbox</button></NotificationBadge>)

    expect(count()).toHaveTextContent('3')
    expect(count()).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('3 unread')).toHaveClass('sr-only')
  })

  it('caps the count at max', () => {
    render(<NotificationBadge count={140}><span /></NotificationBadge>)

    expect(count()).toHaveTextContent('99+')
  })

  it('hides at 0 unless showZero is set', () => {
    const { rerender } = render(<NotificationBadge count={0}><span /></NotificationBadge>)

    expect(count()).toBeNull()

    rerender(<NotificationBadge count={0} showZero><span /></NotificationBadge>)

    expect(count()).toHaveTextContent('0')
  })

  it('shows a dot without a number', () => {
    render(<NotificationBadge dot><span /></NotificationBadge>)

    expect(count()).toBeEmptyDOMElement()
  })
})
