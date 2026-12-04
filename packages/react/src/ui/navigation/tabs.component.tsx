import { X } from 'lucide-react'
import { Tabs as TabsPrimitive } from 'radix-ui'
import { type ComponentProps, type KeyboardEvent, type SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'
import { activeIndicatorClassName, useActiveIndicator } from '../active-indicator'
import { cn } from '../../class-names'

/**
 * The Tabs root. When the active tab changes, it records on `data-direction` which way the indicator moved, so the
 * new panel slides in from that side: from the right for a tab further on, from the left for an earlier one, and
 * from below or above in a vertical list. The first panel does not move, and reduced motion keeps panels still.
 *
 * @param props - Radix Tabs root props. `orientation="vertical"` puts the list beside the panels.
 * @returns The tabs.
 */
export function Tabs ({ className, value, defaultValue, onValueChange, orientation = 'horizontal', ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  /** Where the new panel comes from, relative to the old one. */
  type TabTravel = 'next' | 'previous' | 'below' | 'above'
  const rootRef = useRef<HTMLDivElement>(null)
  const currentRef = useRef(value ?? defaultValue)
  const [travel, setTravel] = useState<TabTravel>()

  const follow = useCallback((next: string) => {
    const order = [...rootRef.current?.querySelectorAll<HTMLElement>('[data-slot=tabs-trigger]') ?? []].map((trigger) => trigger.dataset.value)
    const from = order.indexOf(currentRef.current)
    const to = order.indexOf(next)
    currentRef.current = next
    if (from === -1 || to === -1 || from === to) return
    const forward = to > from
    setTravel(orientation === 'vertical' ? (forward ? 'below' : 'above') : (forward ? 'next' : 'previous'))
  }, [orientation])

  useEffect(() => {
    if (value !== undefined && value !== currentRef.current) follow(value)
  }, [value, follow])

  return (
    <TabsPrimitive.Root
      ref={rootRef}
      data-slot='tabs'
      data-direction={travel}
      value={value}
      defaultValue={defaultValue}
      orientation={orientation}
      onValueChange={(next) => {
        follow(next)
        onValueChange?.(next)
      }}
      className={cn('group/tabs flex gap-3 data-[orientation=horizontal]:flex-col', className)}
      {...props}
    />
  )
}

/** The look of a {@link TabsList}. */
export type TabsVariant = 'pill' | 'underline' | 'outline'

/** Props of {@link TabsList}. */
export interface TabsListProps extends ComponentProps<typeof TabsPrimitive.List> {
  /**
   * `pill` switches views inside a panel. `underline` switches pages in a header, with a brand line under the
   * active tab. `outline` opens documents or records: the active tab is a raised card with a brand cap that joins
   * the panel below it.
   */
  variant?: TabsVariant
  /** Stretches the list to its container and shares the width equally between the tabs. */
  fitted?:  boolean
}

const listVariantClassName: Record<TabsVariant, string> = {
  pill:      'gap-0.5 rounded-md bg-muted p-[3px]',
  underline: 'w-full gap-5 border-b data-[orientation=vertical]:w-auto data-[orientation=vertical]:gap-1 data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-e',
  outline:   'w-full gap-1 border-b data-[orientation=vertical]:w-auto data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-e',
}

const indicatorVariantClassName: Record<TabsVariant, string> = {
  pill:      'rounded-sm bg-background shadow-xs',
  underline: [
    'bg-brand group-data-[orientation=horizontal]/tabs-list:top-auto group-data-[orientation=horizontal]/tabs-list:-bottom-px group-data-[orientation=horizontal]/tabs-list:h-0.5',
    'group-data-[orientation=vertical]/tabs-list:left-auto group-data-[orientation=vertical]/tabs-list:-end-px group-data-[orientation=vertical]/tabs-list:w-0.5',
  ].join(' '),
  outline: [
    'border bg-background before:absolute before:bg-brand',
    'group-data-[orientation=horizontal]/tabs-list:h-[calc(var(--indicator-height)+1px)] group-data-[orientation=horizontal]/tabs-list:rounded-t-md group-data-[orientation=horizontal]/tabs-list:border-b-0',
    'group-data-[orientation=horizontal]/tabs-list:before:inset-x-[-1px] group-data-[orientation=horizontal]/tabs-list:before:-top-px group-data-[orientation=horizontal]/tabs-list:before:h-0.5 group-data-[orientation=horizontal]/tabs-list:before:rounded-t-md',
    'group-data-[orientation=vertical]/tabs-list:w-[calc(var(--indicator-width)+1px)] group-data-[orientation=vertical]/tabs-list:rounded-s-md group-data-[orientation=vertical]/tabs-list:border-e-0',
    'group-data-[orientation=vertical]/tabs-list:before:inset-y-[-1px] group-data-[orientation=vertical]/tabs-list:before:-start-px group-data-[orientation=vertical]/tabs-list:before:w-0.5 group-data-[orientation=vertical]/tabs-list:before:rounded-s-md',
  ].join(' '),
}

/**
 * The row of {@link TabsTrigger}s, or the column in a vertical {@link Tabs}. One indicator slides to the active tab
 * and takes its size: the raised background of `pill`, the brand line of `underline`, or the card of `outline`.
 *
 * @param props - `variant`, `fitted` and Radix Tabs list props.
 * @returns The tab list.
 */
export function TabsList ({ className, variant = 'pill', fitted = false, children, ...props }: TabsListProps) {
  const indicator = useActiveIndicator<HTMLDivElement>('[data-slot=tabs-trigger][data-state=active]')

  return (
    <TabsPrimitive.List
      ref={indicator}
      data-slot='tabs-list'
      data-variant={variant}
      className={cn(
        'group/tabs-list group/indicator relative inline-flex w-fit items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        listVariantClassName[variant],
        fitted && 'w-full [&>[data-slot=tabs-trigger]]:flex-1',
        className,
      )}
      {...props}
    >
      <span aria-hidden='true' data-slot='tabs-indicator' className={cn(activeIndicatorClassName, indicatorVariantClassName[variant])} />
      {children}
    </TabsPrimitive.List>
  )
}

/** Props of {@link TabsTrigger}. */
export interface TabsTriggerProps extends ComponentProps<typeof TabsPrimitive.Trigger> {
  /** A count beside the label, such as unread items. It turns brand on the active tab. */
  count?:      number
  /**
   * Makes the tab closable: a small cross shows on it, and the Delete key closes the focused tab. Move the
   * selection to another tab before you remove the active one.
   */
  onClose?:    () => void
  /** The name of the close action for assistive technology. Default `Close tab`. */
  closeLabel?: string
}

/**
 * Stops a press on the close cross from also selecting the tab under it.
 *
 * @param event - The pointer or mouse event on the cross.
 */
function holdEvent (event: SyntheticEvent): void {
  event.preventDefault()
  event.stopPropagation()
}

/**
 * One tab. It reads the list's variant and orientation, so it has neither of its own.
 *
 * @param props - `count`, `onClose`, `closeLabel` and Radix Tabs trigger props.
 * @returns The tab.
 */
export function TabsTrigger ({ className, count, onClose, closeLabel = 'Close tab', onKeyDown, children, value, ...props }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      data-slot='tabs-trigger'
      data-value={value}
      value={value}
      aria-keyshortcuts={onClose ? 'Delete' : undefined}
      aria-description={onClose ? `${closeLabel}: Delete` : undefined}
      onKeyDown={(event: KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(event)
        if (!(onClose && !event.defaultPrevented && event.key === 'Delete')) {
          return
        }

        event.preventDefault()
        onClose()
      }}
      className={cn(
        'group/tab relative inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap font-medium text-muted-foreground outline-none',
        'hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4',
        'transition-colors duration-150 data-[state=active]:text-foreground motion-reduce:transition-none',
        'group-data-[variant=pill]/tabs-list:h-[calc(var(--control-h)-6px)] group-data-[variant=pill]/tabs-list:rounded-sm group-data-[variant=pill]/tabs-list:px-3 group-data-[variant=pill]/tabs-list:text-[13px]',
        'group-data-[variant=underline]/tabs-list:py-2.5 group-data-[variant=underline]/tabs-list:text-sm',
        'group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:justify-start group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:px-3 group-data-[variant=underline]/tabs-list:data-[orientation=vertical]:py-2',
        'group-data-[variant=outline]/tabs-list:h-(--control-h) group-data-[variant=outline]/tabs-list:px-3.5 group-data-[variant=outline]/tabs-list:text-sm group-data-[variant=outline]/tabs-list:data-[orientation=vertical]:justify-start',
        className,
      )}
      {...props}
    >
      {children}
      {count === undefined
        ? null
        : (
            <span data-slot='tabs-count' className='min-w-5 rounded-full bg-muted px-1.5 text-center text-[11px] leading-5 tabular-nums text-muted-foreground transition-colors group-data-[state=active]/tab:bg-brand-soft group-data-[state=active]/tab:text-brand-text'>
              {count}
            </span>
          )}
      {onClose
        ? (
      // The cross is a pointer shortcut only: the tab itself is the control, and Delete closes it from the keyboard.

            <span
              aria-hidden='true'
              data-slot='tabs-close'
              onPointerDown={holdEvent}
              onMouseDown={holdEvent}
              onClick={(event) => {
                holdEvent(event)
                onClose()
              }}
              className='-me-1 grid size-[18px] place-items-center rounded-sm opacity-50 transition-opacity hover:bg-muted hover:opacity-100 group-data-[state=active]/tab:opacity-80 [&_svg]:size-3'
            >
              <X />
            </span>
          )
        : null}
    </TabsPrimitive.Trigger>
  )
}

/**
 * The panel of one tab. After a change it slides in from the side the indicator came from (see {@link Tabs}).
 *
 * @param props - Radix Tabs content props.
 * @returns The panel.
 */
export function TabsContent ({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot='tabs-content'
      className={cn(
        'flex-1 outline-none',
        'group-data-[direction=next]/tabs:animate-tab-in-next group-data-[direction=previous]/tabs:animate-tab-in-previous',
        'group-data-[direction=below]/tabs:animate-tab-in-below group-data-[direction=above]/tabs:animate-tab-in-above motion-reduce:animate-none',
        className,
      )}
      {...props}
    />
  )
}
