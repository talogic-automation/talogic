import { render, screen } from '@testing-library/react'
import { Avatar, AvatarFallback, AvatarGroup } from './avatar.component'

describe('Avatar', () => {
  it('takes a size', () => {
    render(<Avatar size='lg' data-testid='avatar'><AvatarFallback>ER</AvatarFallback></Avatar>)

    expect(screen.getByTestId('avatar')).toHaveClass('size-10')
  })
})

describe('AvatarGroup', () => {
  const people = ['AN', 'BR', 'CA', 'DI', 'EV']

  it('shows up to max avatars and one avatar for the rest', () => {
    render(<AvatarGroup label='Members' max={3}>{people.map((initials) => <Avatar key={initials}><AvatarFallback>{initials}</AvatarFallback></Avatar>)}</AvatarGroup>)

    const group = screen.getByRole('group', { name: 'Members' })

    expect(group).toHaveTextContent('ANBRCA+2')
    expect(screen.getByRole('img', { name: '2 more' })).toBeInTheDocument()
  })

  it('gives its size to the avatars in it', () => {
    render(<AvatarGroup label='Members' size='sm'><Avatar data-testid='avatar'><AvatarFallback>AN</AvatarFallback></Avatar></AvatarGroup>)

    expect(screen.getByTestId('avatar')).toHaveClass('size-6')
  })
})
