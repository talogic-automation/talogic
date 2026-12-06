import type { ReactNode } from 'react'

/** One node of a {@link TreeView}. */
export interface TreeNode {
  /** A stable id, unique in the whole tree. */
  id:        string
  /** What the row shows. */
  label:     ReactNode
  /** An icon before the label. It is decorative. */
  icon?:     ReactNode
  /** The child nodes. A node with an empty array can expand, but shows nothing under it. */
  children?: readonly TreeNode[]
}

/** A node as the tree shows it: in one flat list, with its place in the hierarchy. */
export interface VisibleNode {
  node:     TreeNode
  /** The depth, from 1 for the top level. */
  level:    number
  /** The id of the parent, or null at the top level. */
  parentId: string | null
  /** The 1-based position among its siblings. */
  position: number
  /** The number of siblings, itself included. */
  setSize:  number
}

/**
 * The nodes a tree shows, in order: every top-level node, and the children of each expanded node under it.
 *
 * @param items - The top-level nodes.
 * @param expanded - The ids of the expanded nodes.
 * @returns The visible nodes, depth first.
 */
export function flattenVisible (items: readonly TreeNode[], expanded: ReadonlySet<string>): VisibleNode[] {
  const visible: VisibleNode[] = []

  function walk (nodes: readonly TreeNode[], level: number, parentId: string | null): void {
    for (const [index, node] of nodes.entries()) {
      visible.push({ node, level, parentId, position: index + 1, setSize: nodes.length })
      if (node.children && expanded.has(node.id)) walk(node.children, level + 1, node.id)
    }
  }
  walk(items, 1, null)

  return visible
}
