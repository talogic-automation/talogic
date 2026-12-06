import { ChevronRight } from 'lucide-react'
import { type KeyboardEvent, type ReactNode, useRef, useState } from 'react'
import { cn } from '../../class-names'
import { flattenVisible, type TreeNode } from './tree-flatten.algorithm'

/** Props of {@link TreeView}. */
export interface TreeViewProps {
  /** The top-level nodes. */
  'items':             readonly TreeNode[]
  /** The ids of the expanded nodes, for a controlled tree. */
  'expanded'?:         readonly string[]
  /** The ids expanded on the first render, for an uncontrolled tree. */
  'defaultExpanded'?:  readonly string[]
  /** Called with the new expanded ids when a node opens or closes. */
  'onExpandedChange'?: (expanded: string[]) => void
  /** The id of the selected node, such as the open page. */
  'selectedId'?:       string | null
  /** Called when a row is clicked, or chosen with Enter or Space. */
  'onSelect'?:         (node: TreeNode) => void
  /** Content at the end of each row, such as a menu button. It shows on hover and focus, and always on touch. */
  'renderActions'?:    (node: TreeNode) => ReactNode
  /** The accessible name of the tree. */
  'aria-label':        string
  'className'?:        string
}

/**
 * An expandable tree of rows, like the page tree of a notes app or a folder browser. It follows the ARIA tree
 * pattern: one tab stop, the arrow keys move and open, Home and End jump, Enter and Space select. Rows indent by
 * level, and nodes with children show a chevron that turns when they open.
 *
 * @param props - The nodes, the expanded and selected state, `renderActions` and the tree's `aria-label`.
 * @returns The tree.
 */
export function TreeView ({ items, expanded, defaultExpanded = [], onExpandedChange, selectedId = null, onSelect, renderActions, 'aria-label': label, className }: TreeViewProps) {
  const [ownExpanded, setOwnExpanded] = useState<readonly string[]>(defaultExpanded)
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const rowsRef = useRef(new Map<string, HTMLDivElement>())
  const open = new Set(expanded ?? ownExpanded)
  const visible = flattenVisible(items, open)
  const tabStop = visible.find((row) => row.node.id === focusedId) ?? visible.find((row) => row.node.id === selectedId) ?? visible[0]

  function setOpen (id: string, isOpen: boolean): void {
    const next = isOpen ? [...open, id] : [...open].filter((openId) => openId !== id)
    if (expanded === undefined) setOwnExpanded(next)
    onExpandedChange?.(next)
  }

  function focusRow (id: string | undefined): void {
    if (id === undefined) return
    setFocusedId(id)
    rowsRef.current.get(id)?.focus()
  }

  function handleKeyDown (event: KeyboardEvent<HTMLDivElement>, index: number): void {
    if (event.target !== event.currentTarget) return
    const row = visible[index]
    if (!row) return
    const { node } = row
    const hasChildren = node.children !== undefined
    const isOpen = open.has(node.id)
    const moves: Record<string, () => void> = {
      'ArrowDown':  () => { focusRow(visible[index + 1]?.node.id) },
      'ArrowUp':    () => { focusRow(visible[index - 1]?.node.id) },
      'Home':       () => { focusRow(visible[0]?.node.id) },
      'End':        () => { focusRow(visible.at(-1)?.node.id) },
      'ArrowRight': () => { if (hasChildren && !isOpen) setOpen(node.id, true); else if (isOpen) focusRow(node.children?.[0]?.id) },
      'ArrowLeft':  () => { if (isOpen) setOpen(node.id, false); else focusRow(row.parentId ?? undefined) },
      'Enter':      () => { onSelect?.(node) },
      ' ':          () => { onSelect?.(node) },
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    move()
  }

  return (
    <div role='tree' aria-label={label} data-slot='tree-view' className={cn('flex flex-col text-sm', className)}>
      {visible.map(({ node, level, position, setSize }, index) => {
        const hasChildren = node.children !== undefined
        const isOpen = open.has(node.id)
        const selected = node.id === selectedId

        return (
          <div
            key={node.id}
            ref={(element) => { if (element) rowsRef.current.set(node.id, element); else rowsRef.current.delete(node.id) }}
            role='treeitem'
            aria-level={level}
            aria-posinset={position}
            aria-setsize={setSize}
            aria-expanded={hasChildren ? isOpen : undefined}
            aria-selected={selected}
            tabIndex={node.id === tabStop?.node.id ? 0 : -1}
            data-selected={selected || undefined}
            className={cn(
              'group/row flex h-(--control-h) cursor-pointer items-center gap-1.5 rounded-md pe-1 outline-none',
              'hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-selected:bg-brand-soft data-selected:font-medium data-selected:text-brand-text',
            )}
            style={{ paddingInlineStart: `${String((level - 1) * 20 + 4)}px` }}
            onClick={(event) => {
              const target = event.target as Element
              if (target.closest('[data-tree-actions]')) return
              setFocusedId(node.id)
              if (target.closest('[data-tree-toggle]')) setOpen(node.id, !isOpen)
              else onSelect?.(node)
            }}
            onKeyDown={(event) => { handleKeyDown(event, index) }}
          >
            <span
              aria-hidden='true'
              data-tree-toggle=''
              className={cn('flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:bg-foreground/10 [&_svg]:size-4', !hasChildren && 'invisible')}
            >
              <ChevronRight className={cn('transition-transform motion-reduce:transition-none', isOpen && 'rotate-90 rtl:-rotate-90')} />
            </span>
            {node.icon && <span aria-hidden='true' className='flex shrink-0 text-muted-foreground [&_svg]:size-4'>{node.icon}</span>}
            <span className='min-w-0 flex-1 truncate'>{node.label}</span>
            {renderActions && (
              <span data-tree-actions='' className='flex shrink-0 items-center opacity-0 group-hover/row:opacity-100 group-focus-within/row:opacity-100 pointer-coarse:opacity-100'>
                {renderActions(node)}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
