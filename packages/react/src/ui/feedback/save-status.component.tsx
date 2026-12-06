import { CloudOff, CircleAlert, Check, LoaderCircle } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../class-names'

/** Where an autosave stands. */
export type SaveState = 'saving' | 'saved' | 'offline' | 'error'

/** Props of {@link SaveStatus}. */
export interface SaveStatusProps extends ComponentProps<'span'> {
  /** The state to show. */
  state:   SaveState
  /** The words of each state. Defaults: "Saving…", "Saved", "Offline" and "Not saved". */
  labels?: Partial<Record<SaveState, ReactNode>>
  /** Extra detail after the word, such as "2 min ago" after "Saved". */
  detail?: ReactNode
}

const DEFAULT_LABELS: Record<SaveState, ReactNode> = { saving: 'Saving…', saved: 'Saved', offline: 'Offline', error: 'Not saved' }

const STATE_LOOK: Record<SaveState, { icon: ReactNode, tone: string }> = {
  saving:  { icon: <LoaderCircle className='animate-spin' />, tone: 'text-muted-foreground' },
  saved:   { icon: <Check />, tone: 'text-muted-foreground' },
  offline: { icon: <CloudOff />, tone: 'text-warning' },
  error:   { icon: <CircleAlert />, tone: 'text-destructive' },
}

/**
 * A quiet status for content that saves or syncs itself, for an app header or an editor footer: a spinner while it
 * saves, a tick once saved, a cloud while offline and an alert when the save failed. Screen readers hear each
 * change once, politely.
 *
 * @param props - `state`, `labels`, `detail` and any `span` props.
 * @returns The status.
 */
export function SaveStatus ({ state, labels, detail, className, ...props }: SaveStatusProps) {
  const { icon, tone } = STATE_LOOK[state]

  return (
    <span data-slot='save-status' data-state={state} role='status' className={cn('inline-flex items-center gap-1.5 text-xs [&_svg]:size-3.5 [&_svg]:shrink-0', tone, className)} {...props}>
      {icon}
      <span>{labels?.[state] ?? DEFAULT_LABELS[state]}</span>
      {detail && <span className='text-muted-foreground'>· {detail}</span>}
    </span>
  )
}
