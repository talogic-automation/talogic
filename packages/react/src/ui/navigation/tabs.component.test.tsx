import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.component'

function Documents ({ onClose = () => {}, orientation, variant = 'pill' }: { onClose?: () => void, orientation?: 'horizontal' | 'vertical', variant?: 'pill' | 'outline' }) {
  return (
    <Tabs defaultValue='brief' orientation={orientation}>
      <TabsList variant={variant}>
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

/** Tabs whose parent sets the value later, as an app that keeps the tab in the location hash does. */
function LateTabs () {
  const [tab, setTab] = useState('brief')

  return (
    <Tabs value={tab} onValueChange={(next) => { setTimeout(() => { setTab(next) }, 100) }}>
      <TabsList>
        <TabsTrigger value='brief'>Brief</TabsTrigger>
        <TabsTrigger value='notes'>Notes</TabsTrigger>
      </TabsList>
      <TabsContent value='brief'>Brief panel</TabsContent>
      <TabsContent value='notes'>Notes panel</TabsContent>
    </Tabs>
  )
}

describe('Tabs', () => {
  it('grows the new content into focus in place with every list variant', async () => {
    render(<Documents />)
    const root = screen.getByRole('tablist').closest<HTMLElement>('[data-slot=tabs]')

    expect(root).not.toHaveAttribute('data-direction')

    await userEvent.click(screen.getByRole('tab', { name: /Notes/ }))
    expect(root).toHaveAttribute('data-direction', 'z')
  })

  it('keeps the old content still until a controlled value arrives, then changes the content once', async () => {
    render(<LateTabs />)
    const root = screen.getByRole('tablist').closest<HTMLElement>('[data-slot=tabs]')

    await userEvent.click(screen.getByRole('tab', { name: 'Notes' }))
    expect(screen.getByText('Brief panel')).toBeInTheDocument()
    expect(root).not.toHaveAttribute('data-direction')

    expect(await screen.findByText('Notes panel')).toBeInTheDocument()
    expect(root).toHaveAttribute('data-direction', 'z')
  })

  it('grows the new outline content into focus in place', async () => {
    render(<Documents variant='outline' />)
    const root = screen.getByRole('tablist').closest<HTMLElement>('[data-slot=tabs]')

    await userEvent.click(screen.getByRole('tab', { name: /Notes/ }))

    expect(root).toHaveAttribute('data-direction', 'z')
    expect(screen.getByRole('tab', { name: 'Brief' })).toHaveAttribute('data-edge', 'start')
  })

  it('raises the outline card unless the list asks for a flap', () => {
    render(<Documents variant='outline' />)

    expect(screen.getByRole('tablist')).toHaveAttribute('data-motion', 'raise')
  })

  it('shows one panel at a time and keeps the frame still', async () => {
    render(<Documents />)

    await userEvent.click(screen.getByRole('tab', { name: /Runs/ }))

    expect(screen.queryByText('Brief panel')).not.toBeInTheDocument()
    expect(screen.getByText('Runs panel')).toHaveAttribute('data-slot', 'tabs-content-body')
  })

  it('grows the new content in place in a vertical list', async () => {
    render(<Documents orientation='vertical' />)

    await userEvent.click(screen.getByRole('tab', { name: /Runs/ }))

    expect(screen.getByRole('tablist').closest('[data-slot=tabs]')).toHaveAttribute('data-direction', 'z')
  })

  it('makes its child element the tab with asChild, with the count inside it', () => {
    render(
      <Tabs defaultValue='access'>
        <TabsList>
          <TabsTrigger value='access' count={3} asChild><a href='#access'>Access</a></TabsTrigger>
        </TabsList>
      </Tabs>,
    )

    const tab = screen.getByRole('tab', { name: /Access/ })
    expect(tab.tagName).toBe('A')
    expect(tab).toHaveAttribute('href', '#access')
    expect(tab).toHaveTextContent('Access3')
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
    const animate = jest.fn(() => ({ addEventListener: jest.fn() }))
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
