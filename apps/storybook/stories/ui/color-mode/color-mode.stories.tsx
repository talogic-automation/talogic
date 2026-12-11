import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardContent, ColorModeToggle, type ColourScheme, ThemeRoot } from '@verogic/react'
import { useState } from 'react'

const meta = {
  title: 'Primitives/Color mode',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/**
 * A themed card with its own toggle.
 *
 * @returns The card.
 */
function ThemedCard () {
  const [scheme, setScheme] = useState<ColourScheme>('light')

  return (
    <ThemeRoot scheme={scheme} className='inline-block rounded-xl bg-background text-foreground'>
      <Card className='w-64'>
        <CardContent className='flex items-center justify-between'>
          <span className='text-sm'>{scheme === 'dark' ? 'Dark' : 'Light'} scheme</span>
          <ColorModeToggle scheme={scheme} onSchemeChange={setScheme} />
        </CardContent>
      </Card>
    </ThemeRoot>
  )
}

/** The toggle switches the region between light and dark. It is a pressed button while the dark scheme is on. */
export const Toggle: Story = {
  render: () => <ThemedCard />,
}
