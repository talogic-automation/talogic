import { render, screen } from '@testing-library/react'
import { SaveStatus } from './save-status.component'

describe('SaveStatus', () => {
  it('says the state, with the detail after it', () => {
    render(<SaveStatus state='saved' detail='2 min ago' />)

    expect(screen.getByRole('status')).toHaveTextContent('Saved· 2 min ago')
  })

  it('takes the words of the app', () => {
    render(<SaveStatus state='error' labels={{ error: 'Não salvo' }} />)

    expect(screen.getByRole('status')).toHaveTextContent('Não salvo')
  })
})
