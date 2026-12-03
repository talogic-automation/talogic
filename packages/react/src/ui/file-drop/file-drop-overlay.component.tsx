import { Ban, Upload } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../class-names'
import { Portal } from '../overlay'

/** Props of {@link FileDropOverlay}. */
export interface FileDropOverlayProps {
  /** True while files are over the window: `isOver` from {@link usePageDrop}. */
  open:           boolean
  /** False when the files fail the accept list: `isAccepted` from {@link usePageDrop}. Default true. */
  accepted?:      boolean
  /** What to do, such as "Drop the quote to upload it". */
  title:          ReactNode
  /** A second line, such as the accepted formats and the size limit. */
  description?:   ReactNode
  /** The title when the files fail the accept list. Default "These files cannot be uploaded here". */
  rejectedTitle?: ReactNode
  /** An icon in place of the upload arrow. */
  icon?:          ReactNode
  /** Classes for the full-screen layer. */
  className?:     string
}

/**
 * The full-screen layer while files are held over the page: the page blurs under a brand tint, a dashed frame
 * shows the drop area, and the message grows in with a pulse around its icon. It turns destructive when the files
 * fail the accept list.
 *
 * It renders in a {@link Portal}, above every other layer, and stays mounted so it can fade in and out. It takes no
 * pointer events, so the drop reaches the window listener of {@link usePageDrop} under it. A polite live region
 * reads the message once when it opens. Reduced motion keeps only the fade.
 *
 * @param props - The open and accepted state, and the message.
 * @returns The overlay.
 */
export function FileDropOverlay ({ open, accepted = true, title, description, rejectedTitle = 'These files cannot be uploaded here', icon, className }: FileDropOverlayProps) {
  const state = open ? (accepted ? 'accepted' : 'rejected') : 'closed'

  return (
    <Portal>
      <div
        data-slot='file-drop-overlay'
        data-state={state}
        className={cn(
          'group/drop pointer-events-none fixed inset-0 z-1000 grid place-items-center p-4 backdrop-blur-md transition-[opacity,visibility] duration-200 motion-reduce:transition-none',
          'data-[state=closed]:invisible data-[state=closed]:opacity-0 data-[state=accepted]:bg-brand/15 data-[state=rejected]:bg-destructive/10',
          className,
        )}
      >
        <div className='grid size-full place-items-center rounded-2xl border-2 border-dashed border-brand/60 transition-colors group-data-[state=rejected]/drop:border-destructive/60'>
          <div
            role='status'
            aria-live='polite'
            className='flex scale-90 flex-col items-center gap-4 text-center transition-transform duration-300 ease-overshoot group-data-[state=accepted]/drop:scale-100 group-data-[state=rejected]/drop:scale-100 motion-reduce:scale-100 motion-reduce:transition-none'
          >
            {open
              ? (
                  <>
                    <span className='relative grid size-20 place-items-center rounded-full bg-brand-soft text-brand group-data-[state=rejected]/drop:bg-destructive-soft group-data-[state=rejected]/drop:text-destructive [&_svg]:size-9'>
                      <span aria-hidden='true' className='absolute inset-0 rounded-full bg-current opacity-20 motion-safe:animate-ping' />
                      {accepted ? (icon ?? <Upload aria-hidden='true' />) : <Ban aria-hidden='true' />}
                    </span>
                    <span className='text-2xl font-semibold text-foreground'>{accepted ? title : rejectedTitle}</span>
                    {description ? <span className='max-w-md text-sm text-muted-foreground'>{description}</span> : null}
                  </>
                )
              : null}
          </div>
        </div>
      </div>
    </Portal>
  )
}
