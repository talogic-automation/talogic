import { Children, isValidElement, type ReactElement, type ReactNode, useState } from 'react'
import { Presence } from './presence.component'
import type { PresenceAnimation } from './presence.recipe'

/** Props of {@link PresenceGroup}. */
export interface PresenceGroupProps {
  /** The items. Give each one a stable `key`: the key tells an added or removed item from one that stays. */
  children:   ReactNode
  /** The motion of each item: `expand` (default), `fade`, `scale` or `drop`. */
  animation?: PresenceAnimation
  /** Animates the items that are there on the first render too. Default false: only later changes animate. */
  initial?:   boolean
  /** The class of the box around each item. */
  className?: string
}

/** One item the group shows: `present` is false while it plays its exit animation. */
interface GroupItem {
  key:     string
  element: ReactElement
  present: boolean
  /** Whether the item plays its enter animation when it first mounts. */
  appear:  boolean
}

/**
 * Animates the items of a list as they are added and removed, like React's Suspense wraps content: put it around
 * the list's children, and give each child a `key`. An added child enters with the animation (by default it grows
 * to its height, so the items under it slide down). A removed child stays until its exit animation ends. The items
 * of the first render do not animate, unless `initial` is set. Each item is wrapped in a {@link Presence} box, so
 * the group adds no element of its own: the parent's layout (flex, grid, gap) applies to the boxes.
 *
 * @param props - The keyed `children`, `animation`, `initial` and the `className` of each box.
 * @returns The items, each in its animated box.
 */
export function PresenceGroup ({ children, animation = 'expand', initial = false, className }: PresenceGroupProps) {
  const [state, setState] = useState(() => ({
    source: children,
    items:  keyedElements(children).map((element): GroupItem => ({ key: String(element.key), element, present: true, appear: initial })),
  }))

  if (state.source !== children) setState({ source: children, items: mergeItems(state.items, keyedElements(children)) })

  function remove (key: string): void {
    setState((current) => ({ ...current, items: current.items.filter((item) => item.key !== key || item.present) }))
  }

  return state.items.map((item) => (
    <Presence
      key={item.key}
      present={item.present}
      animation={animation}
      initial={item.appear}
      className={className}
      onExitComplete={() => { remove(item.key) }}
    >
      {item.element}
    </Presence>
  ))
}

/**
 * The elements among the children, with the keys React gives them.
 *
 * @param children - The group's children.
 * @returns The elements, in order.
 */
function keyedElements (children: ReactNode): ReactElement[] {
  // eslint-disable-next-line @eslint-react/no-children-to-array -- the group must read its children's keys to tell added from removed.
  return Children.toArray(children).filter(isValidElement)
}

/**
 * The items to show after the children change: the new children in their order, and each removed item kept as
 * leaving, after the item it followed.
 *
 * @param previous - The items shown so far.
 * @param next - The new children.
 * @returns The merged items.
 */
function mergeItems (previous: GroupItem[], next: ReactElement[]): GroupItem[] {
  const before = new Map(previous.map((item) => [item.key, item]))
  const nextKeys = new Set(next.map((element) => String(element.key)))
  const merged: GroupItem[] = []
  const placed = new Set<string>()
  let cursor = 0

  function placeUpTo (key: string | null): void {
    for (const element of next.slice(cursor)) {
      cursor++
      const elementKey = String(element.key)
      merged.push({ key: elementKey, element, present: true, appear: before.get(elementKey)?.appear ?? true })
      placed.add(elementKey)
      if (elementKey === key) return
    }
  }

  for (const item of previous) {
    if (!nextKeys.has(item.key)) merged.push({ ...item, present: false })
    else if (!placed.has(item.key)) placeUpTo(item.key)
  }
  placeUpTo(null)

  return merged
}
