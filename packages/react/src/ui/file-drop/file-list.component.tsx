import { FileText, X } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '../../class-names'
import { Button } from '../button'
import { Progress } from '../feedback'
import { PresenceGroup } from '../presence'
import { formatFileSize } from './file-size.mapper'

/** One file in a {@link FileList}. */
export interface FileListItem {
  /** A stable id of the file. */
  id:        string
  name:      string
  /** The size in bytes. */
  size:      number
  /** The upload progress from 0 to 100. A bar shows while it is under 100. */
  progress?: number
  /** Why the file failed, such as "Too large". The row then shows the error in place of the size. */
  error?:    ReactNode
}

/** Props of {@link FileList}. */
export interface FileListProps extends Omit<ComponentProps<'div'>, 'children'> {
  files:        readonly FileListItem[]
  /** Called with the file to remove. Without it the rows have no remove button. */
  onRemove?:    (file: FileListItem) => void
  /** The accessible name of a remove button. Default `Remove {name}`. */
  removeLabel?: (name: string) => string
  /** The locale for the file sizes. Default the runtime locale. */
  locale?:      string
}

const rowClassName = [
  // Layout: the file icon, the name and size, and the remove button in one line.
  'flex items-center gap-3 rounded-lg border px-3 py-2 text-sm',
  // States: a failed file has a destructive border.
  'group-data-invalid/file:border-destructive',
]

/**
 * The files someone chose to upload: the name, the size, a progress bar while the file uploads, the error of a
 * failed file, and a remove button. A file that joins or leaves the list expands in or collapses out, like the other
 * talogic lists. The list is a `div` with the list role, because each row sits in the box that animates it.
 *
 * @param props - `files`, `onRemove`, `removeLabel`, `locale` and any `div` props.
 * @returns The file list.
 */
export function FileList ({ files, onRemove, removeLabel = (name) => `Remove ${name}`, locale, className, ...props }: FileListProps) {
  return (
    // The space between rows is padding inside each animated box, so it grows and shrinks with the row.
    <div role='list' data-slot='file-list' className={cn('flex flex-col [&>*+*>*]:pt-2', className)} {...props}>
      <PresenceGroup>
        {files.map((file) => {
          const failed = file.error !== undefined
          const uploading = !failed && file.progress !== undefined && file.progress < 100

          return (
            <div key={file.id} role='listitem' data-slot='file-list-item' data-invalid={failed || undefined} className='group/file'>
              <div className={cn(rowClassName)}>
                <FileText aria-hidden='true' className={cn('size-5 shrink-0', failed ? 'text-destructive' : 'text-muted-foreground')} />
                <div className='flex min-w-0 flex-1 flex-col gap-1'>
                  <span className='truncate font-medium'>{file.name}</span>
                  {failed
                    ? <span className='text-xs text-destructive'>{file.error}</span>
                    : <span className='text-xs text-muted-foreground tabular-nums'>{formatFileSize(file.size, locale)}</span>}
                  {uploading && <Progress value={file.progress} aria-label={file.name} />}
                </div>
                {onRemove && (
                  <Button variant='ghost' size='icon-sm' aria-label={removeLabel(file.name)} onClick={() => { onRemove(file) }}>
                    <X />
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </PresenceGroup>
    </div>
  )
}
