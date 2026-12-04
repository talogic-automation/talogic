import { useEffect, useRef, useState } from 'react'
import { acceptsFile, mayAcceptDrag } from './file-accept.policy'

/** Options of {@link usePageDrop}. */
export interface PageDropOptions {
  /** Given the dropped files: those the `accept` list takes, then those it refuses. */
  onDrop:    (accepted: File[], rejected: File[]) => void
  /** The files to take, in the format of the `accept` attribute of a file input. Default: every file. */
  accept?:   string
  /** Ignores every drag, for example while an upload runs. */
  disabled?: boolean
}

/** What {@link usePageDrop} reports while a drag is over the window. */
export interface PageDropState {
  /** True while a drag that carries files is over the window. */
  isOver:     boolean
  /** False when the dragged files certainly fail the `accept` list. True while the browser cannot tell yet. */
  isAccepted: boolean
}

/**
 * Makes the whole window a drop target for files, so someone who arrives with a file in hand does not have to aim
 * at a box. Pair it with {@link FileDropOverlay}.
 *
 * Only a drag that carries files counts: dragging selected text is not an upload. Entries are counted rather than
 * trusted one by one, because a drag that moves onto a child fires `dragleave` on the parent it left. A drop zone
 * that takes a drop for itself stops it before the window sees it, so a capture listener ends the drag state in
 * every case.
 *
 * @param options - `onDrop`, `accept` and `disabled`.
 * @returns Whether files are over the window, and whether they look acceptable.
 */
export function usePageDrop (options: PageDropOptions): PageDropState {
  const [state, setState] = useState<PageDropState>({ isOver: false, isAccepted: true })
  const latest = useRef(options)

  latest.current = options

  useEffect(() => {
    let depth = 0

    const carriesFiles = (event: DragEvent): boolean => !latest.current.disabled && Boolean(event.dataTransfer?.types.includes('Files'))
    const reset = (): void => {
      depth = 0
      setState({ isOver: false, isAccepted: true })
    }

    const enter = (event: DragEvent): void => {
      if (!carriesFiles(event)) return
      depth += 1
      const types = [...(event.dataTransfer?.items ?? [])].filter((item) => item.kind === 'file').map((item) => item.type)
      setState({ isOver: true, isAccepted: mayAcceptDrag(types, latest.current.accept) })
    }

    // Without this the browser opens the file instead of giving it to the page.
    const over = (event: DragEvent): void => {
      if (carriesFiles(event)) event.preventDefault()
    }

    const leave = (event: DragEvent): void => {
      if (!carriesFiles(event)) return
      depth = Math.max(0, depth - 1)
      if (depth === 0) reset()
    }

    const drop = (event: DragEvent): void => {
      if (!carriesFiles(event)) return
      event.preventDefault()
      reset()
      const files = [...(event.dataTransfer?.files ?? [])]
      if (files.length === 0) return
      const accept = latest.current.accept
      latest.current.onDrop(files.filter((file) => acceptsFile(file, accept)), files.filter((file) => !acceptsFile(file, accept)))
    }

    const settle = (event: DragEvent): void => {
      if (carriesFiles(event)) reset()
    }

    globalThis.addEventListener('dragenter', enter)
    globalThis.addEventListener('dragover', over)
    globalThis.addEventListener('dragleave', leave)
    globalThis.addEventListener('drop', settle, { capture: true })
    globalThis.addEventListener('drop', drop)

    return () => {
      globalThis.removeEventListener('dragenter', enter)
      globalThis.removeEventListener('dragover', over)
      globalThis.removeEventListener('dragleave', leave)
      globalThis.removeEventListener('drop', settle, { capture: true })
      globalThis.removeEventListener('drop', drop)
    }
  }, [])

  return state
}
