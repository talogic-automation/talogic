import { flattenVisible, type TreeNode } from './tree-flatten.algorithm'

const TREE: TreeNode[] = [
  { id: 'carbonara', label: 'Pasta Carbonara', children: [{ id: 'sauce', label: 'Sauce ratios' }, { id: 'untitled', label: 'Untitled', children: [] }] },
  { id: 'bread', label: 'Bread' },
]

describe('flattenVisible', () => {
  it('shows only the top level when nothing is expanded', () => {
    expect(flattenVisible(TREE, new Set()).map((row) => row.node.id)).toEqual(['carbonara', 'bread'])
  })

  it('puts the children of an expanded node under it, with their level and place', () => {
    const rows = flattenVisible(TREE, new Set(['carbonara']))

    expect(rows.map((row) => [row.node.id, row.level, row.parentId, row.position, row.setSize])).toEqual([
      ['carbonara', 1, null, 1, 2],
      ['sauce', 2, 'carbonara', 1, 2],
      ['untitled', 2, 'carbonara', 2, 2],
      ['bread', 1, null, 2, 2],
    ])
  })
})
