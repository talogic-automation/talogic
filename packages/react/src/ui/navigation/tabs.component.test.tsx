import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.component'

function Documents ({ onClose = () => {}, orientation }: { onClose?: () => void, orientation?: 'horizontal' | 'vertical' }) {
  return (
    <Tabs defaultValue='brief' orientation={orientation}>
      <TabsList variant='outline'>
        <TabsTrigger value='brief'>Brief</TabsTrigger>
        <TabsTrigger value='runs' count={3}>Runs</TabsTrigger>
        <TabsTrigger value='notes' onClose={onClose}>Notes</TabsTrigger>
      </TabsList>
      <TabsContent value='brief'>Brief panel</TabsContent>
      <TabsContent value='runs'>Runs panel</TabsContent>
      <TabsContent value='notes'>Notes panel</TabsContent>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('slides the new content in from the side the indicator came from', async () => {
    render(<Documents />)
    const root = screen.getByRole('tablist').closest<HTMLElement>('[data-slot=tabs]')

    expect(root).not.toHaveAttribute('data-direction')

    await userEvent.click(screen.getByRole('tab', { name: /Notes/ }))
    expect(root).toHaveAttribute('data-direction', 'x')
    expect(root?.style.getPropertyValue('--tab-shift')).toBe('24px')

    await userEvent.click(screen.getByRole('tab', { name: 'Brief' }))
    expect(root?.style.getPropertyValue('--tab-shift')).toBe('-24px')
  })

  it('shows one panel at a time and keeps the frame still', async () => {
    render(<Documents />)

    await userEvent.click(screen.getByRole('tab', { name: /Runs/ }))

    expect(screen.queryByText('Brief panel')).not.toBeInTheDocument()
    expect(screen.getByText('Runs panel')).toHaveAttribute('data-slot', 'tabs-content-body')
  })

  it('moves up and down in a vertical list', async () => {
    render(<Documents orientation='vertical' />)

    await userEvent.click(screen.getByRole('tab', { name: /Runs/ }))

    expect(screen.getByRole('tablist').closest('[data-slot=tabs]')).toHaveAttribute('data-direction', 'y')
  })

  it('shows the count in the name of the tab', () => {
    render(<Documents />)

    expect(screen.getByRole('tab', { name: 'Runs 3' })).toBeInTheDocument()
  })

  it('closes a closable tab with Delete or the cross, without selecting it', async () => {
    const onClose = jest.fn()
    const { container } = render(<Documents onClose={onClose} />)
    const notes = screen.getByRole('tab', { name: /Notes/ })

    expect(notes).toHaveAttribute('aria-keyshortcuts', 'Delete')

    const cross = container.querySelector('[data-slot=tabs-close]')
    if (!cross) throw new Error('The closable tab has no cross.')
    await userEvent.click(cross)
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Brief panel')).toBeInTheDocument()

    notes.focus()
    await userEvent.keyboard('{Delete}')
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('eases the panel frame from the old panel height to the new one', async () => {
    const animate = jest.fn()
    const height = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight')
    Object.defineProperties(HTMLElement.prototype, {
      offsetHeight: { configurable: true, get (this: HTMLElement) { return this.textContent.includes('Runs panel') ? 240 : 120 } },
      animate:      { configurable: true, value: animate },
    })
    render(<Documents />)

    await userEvent.click(screen.getByRole('tab', { name: /Runs/ }))

    expect(animate).toHaveBeenCalledWith([{ minHeight: '120px', maxHeight: '120px' }, { minHeight: '240px', maxHeight: '240px' }], expect.objectContaining({ duration: 250 }))
    if (height) Object.defineProperty(HTMLElement.prototype, 'offsetHeight', height)
    Reflect.deleteProperty(HTMLElement.prototype, 'animate')
  })
})
