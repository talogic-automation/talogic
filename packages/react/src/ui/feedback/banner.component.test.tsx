import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Banner } from './banner.component'

describe('Banner', () => {
  it('is a polite status by default, with an action', () => {
    render(<Banner action={<a href='/status'>Details</a>}>Maintenance on Sunday at 02:00.</Banner>)

    expect(screen.getByRole('status')).toHaveTextContent('Maintenance on Sunday at 02:00.')
    expect(screen.getByRole('link', { name: 'Details' })).toBeInTheDocument()
  })

  it('is an alert for danger and can be dismissed', async () => {
    const onDismiss = jest.fn()
    render(<Banner tone='danger' onDismiss={onDismiss} dismissLabel='Fechar'>Payment failed.</Banner>)

    expect(screen.getByRole('alert')).toHaveTextContent('Payment failed.')

    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })
})
