import { render, screen } from '@testing-library/react'
import { ProgressCircle } from './progress-circle.component'

describe('ProgressCircle', () => {
  it('reports a clamped, rounded value and can show it', () => {
    render(<ProgressCircle aria-label='Upload' value={62.4} showValue />)

    const ring = screen.getByRole('progressbar', { name: 'Upload' })

    expect(ring).toHaveAttribute('aria-valuenow', '62')
    expect(ring).toHaveTextContent('62%')
  })

  it('clamps values outside 0 to 100', () => {
    render(<ProgressCircle aria-label='Sync' value={140} />)

    expect(screen.getByRole('progressbar', { name: 'Sync' })).toHaveAttribute('aria-valuenow', '100')
  })

  it('has no value while indeterminate', () => {
    render(<ProgressCircle aria-label='Loading' showValue />)

    const ring = screen.getByRole('progressbar', { name: 'Loading' })

    expect(ring).not.toHaveAttribute('aria-valuenow')
    expect(ring).toHaveAttribute('data-state', 'indeterminate')
    expect(ring).toHaveTextContent('')
  })
})
