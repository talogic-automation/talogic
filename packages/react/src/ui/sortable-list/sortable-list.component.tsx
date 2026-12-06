import { closestCenter, DndContext, type DragEndEvent, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import { type ComponentProps, createContext, type ReactNode, use } from 'react'
import { buttonVariants } from '../button'
import { cn } from '../../class-names'

/** Props of {@link SortableList}. */
export interface SortableListProps<Item> {
  /** The items, in their current order. */
  items:      readonly Item[]
  /** The stable id of an item. */
  getId:      (item: Item) => string
  /** Called with the items in their new order after a drag or a keyboard move. */
  onReorder:  (items: Item[]) => void
  /** Renders one item. Put a {@link SortableHandle} in it: the handle is what people drag. */
  renderItem: (item: Item, state: { dragging: boolean }) => ReactNode
  /** The accessible name of the list. */
  label?:     string
  className?: string
}

type HandleProps = Pick<ReturnType<typeof useSortable>, 'attributes' | 'listeners' | 'setActivatorNodeRef'>

const HandleContext = createContext<HandleProps | null>(null)

/**
 * A vertical list that people reorder by dragging a handle, like a settings list of activities. A mouse drags at
 * once, a finger after a 200 ms press (so the page still scrolls), and the keyboard picks an item up with Space on
 * its handle, moves it with the arrow keys and drops it with Space. Screen readers hear each step.
 *
 * @param props - The items, `getId`, `onReorder`, `renderItem` and the list's `label`.
 * @returns The list.
 */
export function SortableList<Item> ({ items, getId, onReorder, renderItem, label, className }: SortableListProps<Item>) {
  const mouse = useSensor(MouseSensor, { activationConstraint: { distance: 4 } })
  const touch = useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } })
  const keyboard = useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  const sensors = useSensors(mouse, touch, keyboard)
  const ids = items.map((item) => getId(item))

  function handleDragEnd ({ active, over }: DragEndEvent): void {
    if (!over || active.id === over.id) return
    const from = ids.indexOf(String(active.id))
    const to = ids.indexOf(String(over.id))
    onReorder(arrayMove([...items], from, to))
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <ul data-slot='sortable-list' aria-label={label} className={cn('m-0 flex list-none flex-col gap-2 p-0', className)}>
          {items.map((item) => <SortableRow key={getId(item)} id={getId(item)} render={(dragging) => renderItem(item, { dragging })} />)}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

/**
 * One item of the list: it moves with the drag, and gives its handle the drag listeners.
 *
 * @param props - The item's id and how to render it.
 * @returns The list item.
 */
function SortableRow ({ id, render }: { id: string, render: (dragging: boolean) => ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id })

  return (
    <li
      ref={setNodeRef}
      data-dragging={isDragging || undefined}
      className='relative data-dragging:z-10 data-dragging:opacity-90 data-dragging:shadow-lg'
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      <HandleContext value={{ attributes, listeners, setActivatorNodeRef }}>{render(isDragging)}</HandleContext>
    </li>
  )
}

/** Props of {@link SortableHandle}. */
export interface SortableHandleProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The accessible name, such as "Move Cook". Default "Reorder". */
  label?: string
}

/**
 * The grip people drag to move an item of a {@link SortableList}. Use it inside `renderItem`.
 *
 * @param props - The `label` and any `button` props.
 * @returns The handle button.
 * @throws Error when it is used outside a {@link SortableList} item.
 */
export function SortableHandle ({ label = 'Reorder', className, ...props }: SortableHandleProps) {
  const handle = use(HandleContext)
  if (!handle) throw new Error('SortableHandle must be inside a SortableList item.')

  return (
    <button
      ref={handle.setActivatorNodeRef}
      type='button'
      data-slot='sortable-handle'
      className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'cursor-grab touch-none text-muted-foreground active:cursor-grabbing', className)}
      {...handle.attributes}
      {...handle.listeners}
      {...props}
      aria-label={label}
    >
      <GripVertical />
    </button>
  )
}
