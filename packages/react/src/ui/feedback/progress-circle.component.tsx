import type { ComponentProps } from 'react'
import { cn } from '../../class-names'

const tones = {
  brand:   'text-brand',
  success: 'text-success',
  warning: 'text-warning',
  danger:  'text-destructive',
} as const

/** Props of {@link ProgressCircle}. */
export interface ProgressCircleProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The progress from 0 to 100. Leave it out while the amount of work is not known: the ring then spins. */
  'value'?:      number
  /** The width and height in pixels. Default 40. */
  'size'?:       number
  /** The width of the ring in pixels. Default: a tenth of the size, at least 3. */
  'thickness'?:  number
  /** Shows the percentage in the centre. Use it on rings of 40 px or more. */
  'showValue'?:  boolean
  /** The colour of the filled arc. Default `brand`. */
  'tone'?:       keyof typeof tones
  /** The accessible name, such as "Upload". */
  'aria-label'?: string
}

/**
 * A round progress indicator. With a `value` it fills clockwise from the top (`role="progressbar"` with
 * `aria-valuenow`). Without one it is indeterminate: a quarter arc turns, slower when people ask for reduced motion.
 *
 * @param props - `value`, `size`, `thickness`, `showValue`, `tone`, an `aria-label` and any `div` props.
 * @returns The progress ring.
 */
export function ProgressCircle ({ value, size = 40, thickness, showValue = false, tone = 'brand', className, style, ...props }: ProgressCircleProps) {
  const stroke = thickness ?? Math.max(3, size / 10)
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const determinate = value !== undefined
  const percent = determinate ? Math.min(100, Math.max(0, value)) : 25
  const centre = size / 2

  return (
    <div
      role='progressbar'
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={determinate ? Math.round(percent) : undefined}
      data-slot='progress-circle'
      data-state={determinate ? 'determinate' : 'indeterminate'}
      className={cn('relative inline-flex shrink-0 items-center justify-center', tones[tone], className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      <svg
        aria-hidden='true'
        width={size}
        height={size}
        viewBox={`0 0 ${String(size)} ${String(size)}`}
        className={cn('-rotate-90', !determinate && 'animate-spin motion-reduce:[animation-duration:2.5s]')}
      >
        <circle cx={centre} cy={centre} r={radius} fill='none' strokeWidth={stroke} className='stroke-muted' />
        <circle
          cx={centre}
          cy={centre}
          r={radius}
          fill='none'
          stroke='currentColor'
          strokeWidth={stroke}
          strokeLinecap='round'
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - percent / 100)}
          className='transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none'
        />
      </svg>
      {showValue && determinate && (
        <span className='absolute font-medium tabular-nums text-foreground' style={{ fontSize: Math.max(10, size * 0.26) }}>
          {Math.round(percent)}%
        </span>
      )}
    </div>
  )
}
