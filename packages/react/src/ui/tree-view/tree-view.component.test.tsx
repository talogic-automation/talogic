import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { TreeNode } from './tree-flatten.algorithm'
import { TreeView } from './tree-view.component'

const TREE: TreeNode[] = [
  { id: 'carbonara', label: 'Pasta Carbonara', children: [{ id: 'sauce', label: 'Sauce ratios' }] },
  { id: 'bread', label: 'Bread' },
]

describe('TreeView', () => {
  it('opens a node with the right arrow and moves into it', async () => {
    render(<TreeView aria-label='Pages' items={TREE} />)

    const carbonara = screen.getByRole('treeitem', { name: 'Pasta Carbonara' })
    carbonara.focus()
    await userEvent.keyboard('{ArrowRight}')

    expect(carbonara).toHaveAttribute('aria-expanded', 'true')

    await userEvent.keyboard('{ArrowRight}')

    expect(screen.getByRole('treeitem', { name: 'Sauce ratios' })).toHaveFocus()
    expect(screen.getByRole('treeitem', { name: 'Sauce ratios' })).toHaveAttribute('aria-level', '2')

    await userEvent.keyboard('{ArrowLeft}')

    expect(carbonara).toHaveFocus()
  })

  it('keeps one tab stop and selects with Enter', async () => {
    const onSelect = jest.fn()
    render(<TreeView aria-label='Pages' items={TREE} selectedId='bread' onSelect={onSelect} />)

    expect(screen.getByRole('treeitem', { name: 'Bread' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('treeitem', { name: 'Pasta Carbonara' })).toHaveAttribute('tabindex', '-1')

    screen.getByRole('treeitem', { name: 'Bread' }).focus()
    await userEvent.keyboard('{ArrowUp}{Enter}')

    expect(onSelect).toHaveBeenCalledWith(TREE[0])
  })

  it('reports the expanded ids to a controlled tree', async () => {
    const onExpandedChange = jest.fn()
    render(<TreeView aria-label='Pages' items={TREE} expanded={['carbonara']} onExpandedChange={onExpandedChange} />)

    screen.getByRole('treeitem', { name: 'Pasta Carbonara' }).focus()
    await userEvent.keyboard('{ArrowLeft}')

    expect(onExpandedChange).toHaveBeenCalledWith([])
  })
})
