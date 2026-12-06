import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../class-names'

/** How strong a password is, from 0 (nothing typed) to 4 (strong). */
export type PasswordScore = 0 | 1 | 2 | 3 | 4

/** Props of {@link PasswordStrength}. */
export interface PasswordStrengthProps extends ComponentProps<'div'> {
  /** The score the app worked out, for example with zxcvbn. The meter does not judge the password itself. */
  score:  PasswordScore
  /** The word for the score, such as "Weak" or "Strong". It shows beside the meter and names it. */
  label?: ReactNode
}

const SEGMENT_TONE: Record<PasswordScore, string> = {
  0: 'bg-muted',
  1: 'bg-destructive',
  2: 'bg-warning',
  3: 'bg-success/70',
  4: 'bg-success',
}

/**
 * A four-segment meter of password strength, under a {@link PasswordInput}. The app gives the score: 1 fills one
 * red segment, 2 two amber ones, 3 three light green ones and 4 all four in green.
 *
 * @param props - `score`, `label` and any `div` props.
 * @returns The meter.
 */
export function PasswordStrength ({ score, label, className, ...props }: PasswordStrengthProps) {
  return (
    <div data-slot='password-strength' className={cn('flex items-center gap-2', className)} {...props}>
      <div role='meter' aria-valuemin={0} aria-valuemax={4} aria-valuenow={score} aria-valuetext={typeof label === 'string' ? label : undefined} aria-label='Password strength' className='grid flex-1 grid-cols-4 gap-1'>
        {[1, 2, 3, 4].map((segment) => (
          <span key={segment} className={cn('h-1.5 rounded-full transition-colors', segment <= score ? SEGMENT_TONE[score] : 'bg-muted')} />
        ))}
      </div>
      {label && <span className='min-w-12 text-xs text-muted-foreground'>{label}</span>}
    </div>
  )
}
