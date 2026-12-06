import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ComponentProps } from 'react'
import { DayPicker } from 'react-day-picker'
import { buttonVariants } from '../button'
import { cn } from '../../class-names'

/** Props of {@link Calendar}: the props of react-day-picker's DayPicker. */
export type CalendarProps = ComponentProps<typeof DayPicker>

/**
 * The shadcn/ui Calendar: a month grid to pick a day, several days or a range, built on react-day-picker. Pass
 * `locale` (from `react-day-picker/locale`) for the month and weekday names, and `disabled` or `endMonth` to limit
 * the days, such as no day after today for a history.
 *
 * @param props - Any DayPicker props, such as `mode`, `selected`, `onSelect`, `locale` and `disabled`.
 * @returns The calendar.
 */
export function Calendar ({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  const navButton = cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'size-8')

  return (
    <DayPicker
      data-slot='calendar'
      showOutsideDays={showOutsideDays}
      className={cn('w-fit p-3 text-sm', className)}
      classNames={{
        months:          'relative flex flex-col gap-4 sm:flex-row',
        month:           'flex flex-col gap-3',
        nav:             'absolute inset-x-0 top-0 flex items-center justify-between',
        button_previous: navButton,
        button_next:     navButton,
        month_caption:   'flex h-8 items-center justify-center px-10',
        caption_label:   'text-sm font-medium',
        month_grid:      'border-collapse',
        weekdays:        'flex',
        weekday:         'w-9 text-center text-xs font-normal text-muted-foreground',
        week:            'mt-1 flex',
        day:             'size-9 p-0 text-center',
        day_button:      cn(buttonVariants({ variant: 'ghost' }), 'size-9 p-0 font-normal tabular-nums'),
        selected:        '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:before:hidden',
        today:           '[&>button]:font-semibold [&>button]:text-brand-text',
        outside:         'text-muted-foreground/60 [&>button]:text-muted-foreground/60',
        disabled:        'opacity-40 [&>button]:pointer-events-none',
        range_middle:    '[&>button]:rounded-none [&>button]:bg-brand-soft [&>button]:text-foreground',
        range_start:     '[&>button]:rounded-e-none',
        range_end:       '[&>button]:rounded-s-none',
        hidden:          'invisible',
        ...classNames,
      }}
      components={{ Chevron: CalendarChevron }}
      {...props}
    />
  )
}

/**
 * The arrow of the month buttons.
 *
 * @param props - The `orientation` DayPicker gives.
 * @returns A left or right chevron.
 */
function CalendarChevron ({ orientation }: { orientation?: 'up' | 'down' | 'left' | 'right' }) {
  return orientation === 'left' ? <ChevronLeft className='size-4 rtl:rotate-180' /> : <ChevronRight className='size-4 rtl:rotate-180' />
}
