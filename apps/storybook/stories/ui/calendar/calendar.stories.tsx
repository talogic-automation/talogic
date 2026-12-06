import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import type { DateRange } from 'react-day-picker'
import { ptBR } from 'react-day-picker/locale'
import { Calendar, Card, DatePicker, Field } from '@talogic/react'

const meta = {
  title: 'Primitives/Calendar',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const TODAY = new Date(2026, 11, 6)

/** A single day, with no day after today, like a history. */
export const SingleDay: Story = {
  render: function SingleDayStory () {
    const [day, setDay] = useState<Date | undefined>(TODAY)

    return <Card className='w-fit'><Calendar mode='single' selected={day} onSelect={setDay} defaultMonth={TODAY} today={TODAY} disabled={{ after: TODAY }} /></Card>
  },
}

/** A range of days, over two months, in Portuguese. */
export const Range: Story = {
  render: function RangeStory () {
    const [range, setRange] = useState<DateRange | undefined>(() => ({ from: new Date(2026, 11, 2), to: new Date(2026, 11, 9) }))

    return <Card className='w-fit'><Calendar mode='range' numberOfMonths={2} selected={range} onSelect={setRange} defaultMonth={TODAY} locale={ptBR} /></Card>
  },
}

/** The date picker: a button that opens the calendar in a popover. */
export const Picker: Story = {
  render: function PickerStory () {
    const [day, setDay] = useState<Date | undefined>()

    return <div className='w-64'><Field label='Due date'><DatePicker value={day} onValueChange={setDay} formatLocale='en-GB' /></Field></div>
  },
}
