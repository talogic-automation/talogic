import { CalendarRange } from 'lucide-react'
import { useState } from 'react'
import type { DateRange, Matcher } from 'react-day-picker'
import { Button } from '../button'
import { useFieldControl } from '../field'
import { Popover, PopoverContent, PopoverTrigger } from '../overlay'
import { cn } from '../../class-names'
import { Calendar, type CalendarProps } from './calendar.component'

/** A named range people can pick in one step, such as "Last 7 days". */
export interface DateRangePreset {
  /** The text of the preset button. */
  label: string
  /** The range the preset picks. */
  range: DateRange
}

/** Props of {@link DateRangePicker}. */
export interface DateRangePickerProps {
  /** The chosen range, or undefined when none is chosen. `to` is undefined while only the first day is picked. */
  'value'?:         DateRange
  /** Called with the range after each pick. */
  'onValueChange'?: (value: DateRange | undefined) => void
  /** Named ranges shown beside the calendar. */
  'presets'?:       readonly DateRangePreset[]
  /** The first day people can pick. */
  'min'?:           Date
  /** The last day people can pick. */
  'max'?:           Date
  /** More days that cannot be picked. */
  'disabled'?:      Matcher | Matcher[]
  /** The text of the button while no range is chosen. Default "Pick a date range". */
  'placeholder'?:   string
  /** The BCP 47 locale of the button text, such as `pt-BR`. Default: the browser's. */
  'formatLocale'?:  string
  /** The DayPicker locale, from `react-day-picker/locale`, for the month and weekday names. */
  'locale'?:        CalendarProps['locale']
  /** The accessible name of the presets list. Default "Presets". */
  'presetsLabel'?:  string
  'aria-label'?:    string
  'className'?:     string
}

/**
 * Writes a range as short text, such as "1 – 7 Dec 2026", with the shared parts of the two days written once.
 *
 * @param range - The range.
 * @param locale - The BCP 47 locale, or undefined for the browser's.
 * @returns The text.
 */
function formatRange (range: DateRange, locale: string | undefined): string {
  if (!range.from) return ''
  const format = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })

  return range.to ? format.formatRange(range.from, range.to) : `${format.format(range.from)} –`
}

/**
 * A button that shows the chosen range and opens two months side by side (one month on a narrow screen) to pick a
 * first and a last day. Optional presets beside the calendar pick a whole range at once. The popover closes when a
 * preset or the last day is picked. Inside a `Field` the button takes the field's id, description and invalid state.
 *
 * @param props - `value`, `onValueChange`, `presets`, `min`, `max`, `disabled`, `placeholder`, `formatLocale`,
 * `locale`, `presetsLabel` and an `aria-label`.
 * @returns The date range picker.
 */
export function DateRangePicker ({ value, onValueChange, presets, min, max, disabled, placeholder = 'Pick a date range', formatLocale, locale, presetsLabel = 'Presets', 'aria-label': label, className }: DateRangePickerProps) {
  const [open, setOpen] = useState(false)
  const control = useFieldControl()
  const limits: Matcher[] = [
    ...(min ? [{ before: min }] : []),
    ...(max ? [{ after: max }] : []),
    ...(disabled === undefined ? [] : [disabled].flat()),
  ]

  function pick (range: DateRange | undefined): void {
    onValueChange?.(range)
    if (range?.from && range.to && range.from.getTime() !== range.to.getTime()) setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant='outline' data-slot='date-range-picker' aria-label={label} className={cn('w-full justify-start font-normal', !value?.from && 'text-muted-foreground', className)} {...control}>
          <CalendarRange />
          {value?.from ? formatRange(value, formatLocale) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='flex w-auto flex-col p-0 sm:flex-row' align='start'>
        {presets && presets.length > 0 && (
          <ul aria-label={presetsLabel} className='m-0 flex list-none flex-row flex-wrap gap-1 border-b p-2 sm:flex-col sm:border-e sm:border-b-0'>
            {presets.map((preset) => (
              <li key={preset.label}>
                <Button variant='ghost' size='sm' className='w-full justify-start' onClick={() => { onValueChange?.(preset.range); setOpen(false) }}>
                  {preset.label}
                </Button>
              </li>
            ))}
          </ul>
        )}
        <Calendar
          mode='range'
          numberOfMonths={2}
          selected={value}
          defaultMonth={value?.from}
          startMonth={min}
          endMonth={max}
          disabled={limits}
          locale={locale}
          onSelect={pick}
        />
      </PopoverContent>
    </Popover>
  )
}
