import { X } from 'lucide-react'
import { Tabs as TabsPrimitive } from 'radix-ui'
import { type ComponentProps, createContext, type CSSProperties, type KeyboardEvent, type RefObject, type SyntheticEvent, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { activeIndicatorClassName, useActiveIndicator } from '../active-indicator'
import { cn } from '../../class-names'

/** What a {@link Tabs} root tells its panels: the open tab, and the height of the panel open before the last change. */
interface TabsMotion {
  active:        string | undefined
  fromHeightRef: RefObject<number | undefined>
}

const TabsMotionContext = createContext<TabsMotion | null>(null)

/** The smallest distance a panel travels in, in px, so a move to the next tab still reads as a slide. */
const MIN_PANEL_SHIFT = 24

/**
 * How far the new panel starts from its place: the distance the indicator travels, scaled by how much bigger the
 * panel is than the list (a parallax), at least {@link MIN_PANEL_SHIFT} and at most half the panel.
 *
 * @param travel - The signed distance between the old and the new tab, in px.
 * @param listSize - The width (or height, in a vertical list) of the tab list.
 * @param panelSize - The width (or height) of the tabs root.
 * @param forward - True when the new tab comes after the old one.
 * @returns The signed start offset of the panel content, in px.
 */
function panelShift (travel: number, listSize: number, panelSize: number, forward: boolean): number {
  const scaled = Math.abs(travel) * (listSize > 0 ? panelSize / listSize : 1)
  const size = Math.min(Math.max(scaled, MIN_PANEL_SHIFT), Math.max(panelSize / 2, MIN_PANEL_SHIFT))

  return Math.round(forward ? size : -size)
}

/**
 * The Tabs root. When the active tab changes, the content of the new panel slides in with the indicator, from the
 * side the indicator came from. It travels further than the indicator, in proportion to the size of the panel, so
 * it moves faster, like a parallax. The panel frame stays in place and grows or shrinks from the old panel's height
 * to the new one's in the same time. The first panel does not move. Reduced motion
 * keeps panels still.
 *
 * @param props - Radix Tabs root props. `orientation="vertical"` puts the list beside the panels.
 * @returns The tabs.
 */
export function Tabs ({ className, style, children, value, defaultValue, onValueChange, orientation = 'horizontal', ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  const rootRef = useRef<HTMLDivElement>(null)
  const currentRef = useRef(value ?? defaultValue)
  const [shift, setShift] = useState<number>()
  const fromHeightRef = useRef<number>(undefined)
  const [active, setActive] = useState(value ?? defaultValue)

  const follow = useCallback((next: string) => {
    const root = rootRef.current
    const triggers = [...root?.querySelectorAll<HTMLElement>('[data-slot=tabs-trigger]') ?? []]
    const from = triggers.find((trigger) => trigger.dataset.value === currentRef.current)
    const to = triggers.find((trigger) => trigger.dataset.value === next)
    currentRef.current = next
    setActive(next)
    if (!root || !from || !to || from === to) return
    fromHeightRef.current = root.querySelector<HTMLElement>('[data-slot=tabs-content][data-state=active]')?.offsetHeight
    const vertical = orientation === 'vertical'
    const list = root.querySelector<HTMLElement>('[data-slot=tabs-list]')
    const travel = vertical ? to.offsetTop - from.offsetTop : to.offsetLeft - from.offsetLeft
    const forward = triggers.indexOf(to) > triggers.indexOf(from)
    setShift(panelShift(travel, (vertical ? list?.offsetHeight : list?.offsetWidth) ?? 0, vertical ? root.offsetHeight : root.offsetWidth, forward))
  }, [orientation])

  useEffect(() => {
    if (value !== undefined && value !== currentRef.current) follow(value)
  }, [value, follow])

  return (
    <TabsPrimitive.Root
      ref={rootRef}
      data-slot='tabs'
      data-direction={shift === undefined ? undefined : (orientation === 'vertical' ? 'y' : 'x')}
      style={shift === undefined ? style : { ...style, '--tab-shift': `${String(shift)}px` } as CSSProperties}
      value={value}
      defaultValue={defaultValue}
      orientation={orientation}
      onValueChange={(next) => {
        follow(next)
        onValueChange?.(next)
      }}
      className={cn('group/tabs flex gap-3 data-[orientation=horizontal]:flex-col has-[>[data-slot=tabs-list][data-variant=outline]]:gap-0', className)}
      {...props}
    >
      <TabsMotionContext value={{ active, fromHeightRef }}>{children}</TabsMotionContext>
    </TabsPrimitive.Root>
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
  // The accent is the card's own 2 px border, on the edge across from the panel, so it follows the rounded corners.
  outline: [
    'border bg-background',
    'group-data-[orientation=horizontal]/tabs-list:h-[calc(var(--indicator-height)+1px)] group-data-[orientation=horizontal]/tabs-list:rounded-t-md group-data-[orientation=horizontal]/tabs-list:border-b-0 group-data-[orientation=horizontal]/tabs-list:border-t-2 group-data-[orientation=horizontal]/tabs-list:border-t-brand',
    'group-data-[orientation=vertical]/tabs-list:w-[calc(var(--indicator-width)+1px)] group-data-[orientation=vertical]/tabs-list:rounded-s-md group-data-[orientation=vertical]/tabs-list:border-e-0 group-data-[orientation=vertical]/tabs-list:border-s-2 group-data-[orientation=vertical]/tabs-list:border-s-brand',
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
        'group-data-[variant=outline]/tabs-list:h-(--control-h) group-data-[variant=outline]/tabs-list:rounded-t-md group-data-[variant=outline]/tabs-list:focus-visible:ring-inset group-data-[variant=outline]/tabs-list:px-3.5 group-data-[variant=outline]/tabs-list:text-sm group-data-[variant=outline]/tabs-list:data-[orientation=vertical]:justify-start',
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

/** Props of {@link TabsContent}. */
export interface TabsContentProps extends ComponentProps<typeof TabsPrimitive.Content> {
  /** Classes for the content inside the panel: its layout, such as `flex flex-col gap-4`. `className` styles the frame. */
  bodyClassName?: string
}

/**
 * The panel of one tab. The panel itself (its frame, from `className`) stays in place and eases from the old panel's
 * height to its own. After a change, its content
 * slides in with the indicator (see {@link Tabs}) and is clipped by the frame. With the `outline` list, the panel
 * joins the list with no gap, so give it the side and bottom borders.
 *
 * @param props - `bodyClassName` and Radix Tabs content props.
 * @returns The panel.
 */
export function TabsContent ({ className, bodyClassName, children, ...props }: TabsContentProps) {
  const motion = useContext(TabsMotionContext)
  const frameRef = useRef<HTMLDivElement>(null)
  const isActive = motion?.active === props.value

  // When this panel opens, it takes over the height of the panel it replaces, then eases to its own height together
  // with the content slide. Radix shows the panel a moment after the tab changes, so the panel waits for its first
  // real size; a ResizeObserver reports it after layout and before paint, so no frame shows the wrong height. The
  // animation sets min-height and max-height, which a flex layout respects where it ignores height. Web Animations
  // work in every browser and need no height: auto keyword.
  useLayoutEffect(() => {
    const frame = frameRef.current
    const from = motion?.fromHeightRef.current
    if (!isActive || !frame || !motion || from === undefined) return
    motion.fromHeightRef.current = undefined
    if (typeof frame.animate !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    function grow (to: number): void {
      if (frame && Math.abs(to - (from ?? to)) >= 1) frame.animate(
        [{ minHeight: `${String(from)}px`, maxHeight: `${String(from)}px` }, { minHeight: `${String(to)}px`, maxHeight: `${String(to)}px` }],
        { duration: 250, easing: 'cubic-bezier(0.2, 0, 0, 1)' },
      )
    }

    if (frame.offsetHeight > 0) {
      grow(frame.offsetHeight)

      return
    }
    const sizes = new ResizeObserver(() => {
      if (frame.offsetHeight === 0) return
      sizes.disconnect()
      grow(frame.offsetHeight)
    })
    sizes.observe(frame)

    return () => { sizes.disconnect() }
  }, [isActive, motion])

  return (
    <TabsPrimitive.Content ref={frameRef} data-slot='tabs-content' className={cn('flex-1 overflow-clip outline-none', className)} {...props}>
      <div
        data-slot='tabs-content-body'
        className={cn(
          'group-data-[direction=x]/tabs:animate-tab-in-x group-data-[direction=y]/tabs:animate-tab-in-y motion-reduce:animate-none',
          bodyClassName,
        )}
      >
        {children}
      </div>
    </TabsPrimitive.Content>
  )
}
