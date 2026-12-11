import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, Presence, type PresenceAnimation, PresenceGroup, SegmentedControl, SegmentedControlItem, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@verogic/react'

const meta = {
  title:      'Primitives/Presence',
  component:  Presence,
  parameters: {
    docs: {
      description: {
        component: 'Shows and hides a box with an enter and an exit animation. The box leaves the DOM only after its exit animation ends. Overlays (dialogs, popovers, menus) already animate themselves: use Presence for content that appears in place.',
      },
    },
  },
  args: { present: true },
} satisfies Meta<typeof Presence>

export default meta
type Story = StoryObj<typeof meta>

/** The three motions. Toggle them to see the enter and the exit. */
export const Animations: Story = {
  render: function AnimationsStory () {
    const [present, setPresent] = useState(true)

    return (
      <div className='flex flex-col gap-4'>
        <Button className='w-fit' onClick={() => { setPresent((value) => !value) }}>{present ? 'Hide' : 'Show'}</Button>
        <div className='grid h-32 grid-cols-3 gap-4'>
          {(['fade', 'scale', 'drop'] as PresenceAnimation[]).map((animation) => (
            <Presence key={animation} present={present} animation={animation} className='grid place-items-center rounded-lg bg-brand-soft font-medium text-brand-text'>
              {animation}
            </Presence>
          ))}
        </div>
      </div>
    )
  },
}

/** PresenceGroup around a list: an added field grows into place and pushes the fields under it down; a removed one shrinks away. The fields of the first render do not animate. */
export const ListOfFields: Story = {
  render: function ListOfFieldsStory () {
    const [fields, setFields] = useState(['title', 'rate'])
    const [next, setNext] = useState(1)

    return (
      <div className='flex w-96 flex-col gap-3'>
        <Button className='w-fit' onClick={() => { setFields((current) => [...current, `field ${next}`]); setNext((value) => value + 1) }}>Add field</Button>
        <div className='flex flex-col'>
          <PresenceGroup>
            {fields.map((field) => (
              <div key={field} className='pb-3'>
                <div className='flex items-center justify-between rounded-lg border border-border p-4'>
                  <span className='font-medium'>{field}</span>
                  <Button variant='ghost' size='sm' onClick={() => { setFields((current) => current.filter((name) => name !== field)) }}>Remove</Button>
                </div>
              </div>
            ))}
          </PresenceGroup>
        </div>
      </div>
    )
  },
}

/** Easing curves to compare: the curve for the enter, then the curve for the exit. */
const CURVES = {
  'slow-start':           { label: 'Slow start', enter: 'cubic-bezier(0.3, 0, 0.2, 1)', exit: 'cubic-bezier(0.4, 0, 1, 1)' },
  'emphasised':           { label: 'Emphasised (overlays)', enter: 'cubic-bezier(0.2, 0, 0, 1)', exit: 'cubic-bezier(0.3, 0, 0.8, 0.15)' },
  'ease-out-in':          { label: 'Ease out, ease in', enter: 'ease-out', exit: 'ease-in' },
  'ease-in-out':          { label: 'Ease in-out both ways (current)', enter: 'cubic-bezier(0.65, 0, 0.35, 1)', exit: 'cubic-bezier(0.65, 0, 0.35, 1)' },
  'ease-in-out-reversed': { label: 'Ease in, ease out (reversed)', enter: 'ease-in', exit: 'ease-out' },
  'overshoot':            { label: 'Overshoot', enter: 'cubic-bezier(0.34, 1.56, 0.64, 1)', exit: 'cubic-bezier(0.36, 0, 0.66, -0.56)' },
  'linear':               { label: 'Linear', enter: 'linear', exit: 'linear' },
} as const

/** A lab to compare durations and easing curves on a real device. The choice applies to all four motions. */
export const EasingLab: Story = {
  render: function EasingLabStory () {
    const [present, setPresent] = useState(true)
    const [duration, setDuration] = useState('300')
    const [curve, setCurve] = useState<keyof typeof CURVES>('ease-in-out')
    const timing = { animationDuration: `${duration}ms`, animationTimingFunction: present ? CURVES[curve].enter : CURVES[curve].exit }

    return (
      <div className='flex max-w-md flex-col gap-4'>
        <SegmentedControl fitted aria-label='Duration' value={duration} onValueChange={setDuration}>
          {['200', '300', '400', '500'].map((ms) => <SegmentedControlItem key={ms} value={ms}>{ms} ms</SegmentedControlItem>)}
        </SegmentedControl>
        <Select value={curve} onValueChange={(value) => { setCurve(value as keyof typeof CURVES) }}>
          <SelectTrigger aria-label='Easing curve'><SelectValue /></SelectTrigger>
          <SelectContent>
            {Object.entries(CURVES).map(([name, { label }]) => <SelectItem key={name} value={name}>{label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Button className='w-fit' onClick={() => { setPresent((value) => !value) }}>{present ? 'Hide' : 'Show'}</Button>
        <div className='grid h-28 grid-cols-3 gap-3'>
          {(['fade', 'scale', 'drop'] as PresenceAnimation[]).map((animation) => (
            <Presence key={animation} present={present} animation={animation} style={timing} className='grid place-items-center rounded-lg bg-brand-soft font-medium text-brand-text'>
              {animation}
            </Presence>
          ))}
        </div>
        <div className='flex flex-col'>
          <Presence present={present} animation='expand' style={timing}>
            <div className='pb-3'><div className='rounded-lg border border-border p-4 font-medium'>expand</div></div>
          </Presence>
          <p className='m-0 text-sm text-muted-foreground'>This line moves when the expand box grows or shrinks.</p>
        </div>
      </div>
    )
  },
}
