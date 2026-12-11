import type { Meta, StoryObj } from '@storybook/react-vite'
import { BREAKPOINTS, type Breakpoint, Badge, useBreakpoint, useMediaQuery } from '@verogic/react'

const meta = {
  title: 'Primitives/Media query',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/**
 * One row for each breakpoint.
 *
 * @param props - The breakpoint.
 * @returns The row.
 */
function BreakpointRow ({ breakpoint }: { breakpoint: Breakpoint }) {
  const active = useBreakpoint(breakpoint)

  return (
    <li className='flex items-center gap-3 text-[13px]'>
      <span className='w-10 font-mono'>{breakpoint}</span>
      <span className='w-20 text-muted-foreground'>{BREAKPOINTS[breakpoint]}</span>
      <Badge variant={active ? 'success' : 'outline'}>{active ? 'Active' : 'Not active'}</Badge>
    </li>
  )
}

/**
 * The live state of each breakpoint and of the reduced-motion setting. Resize the window to see the rows change.
 *
 * @returns The panel.
 */
function MediaQueryPanel () {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <div className='flex flex-col gap-4'>
      <ul className='m-0 flex list-none flex-col gap-2 p-0'>
        {(Object.keys(BREAKPOINTS) as Breakpoint[]).map((breakpoint) => <BreakpointRow key={breakpoint} breakpoint={breakpoint} />)}
      </ul>
      <span className='text-[13px]'>Reduced motion: <strong>{reducedMotion ? 'on' : 'off'}</strong></span>
    </div>
  )
}

/** `useBreakpoint` and `useMediaQuery` follow the window as it changes. */
export const Live: Story = {
  render: () => <MediaQueryPanel />,
}
