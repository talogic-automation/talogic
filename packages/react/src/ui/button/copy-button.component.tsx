import { Check, Copy } from 'lucide-react'
import { type MouseEvent, useEffect, useState } from 'react'
import { Button, type ButtonProps } from './button.component'
import { IconSwap } from './icon-swap.component'

/** How long the check mark shows after a copy, in milliseconds. */
const COPIED_MS = 2000

/** Props of {@link CopyButton}. */
export interface CopyButtonProps extends Omit<ButtonProps, 'value' | 'onCopy' | 'onError'> {
  /** The text to copy. */
  value:        string
  /** The name of the action. It names an icon-only button. Default "Copy". */
  label?:       string
  /** The text that screen readers hear after a copy. Default "Copied". */
  copiedLabel?: string
  /** Called after the text is on the clipboard. */
  onCopy?:      (value: string) => void
  /** Called when the browser refuses the clipboard write, such as on a page without a secure context. */
  onError?:     (error: unknown) => void
}

/**
 * A button that puts a text on the clipboard. Its icon changes to a check mark for 2 s, and a polite live region
 * says "Copied". Without children it is an icon button, named by `label`; with children it shows the icon and them.
 *
 * @param props - `value`, `label`, `copiedLabel`, `onCopy`, `onError` and any {@link Button} props.
 * @returns The button and its live region.
 */
export function CopyButton ({ value, label = 'Copy', copiedLabel = 'Copied', onCopy, onError, onClick, children, variant = 'ghost', size, ...props }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => { setCopied(false) }, COPIED_MS)

    return () => { clearTimeout(timer) }
  }, [copied])

  async function copy (event: MouseEvent<HTMLButtonElement>): Promise<void> {
    onClick?.(event)
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      onCopy?.(value)
    } catch (error) {
      onError?.(error)
    }
  }

  return (
    <>
      <Button
        data-slot='copy-button'
        data-copied={copied || undefined}
        variant={variant}
        size={size ?? (children ? 'sm' : 'icon-sm')}
        aria-label={children ? undefined : label}
        onClick={(event) => { void copy(event) }}
        {...props}
      >
        <IconSwap swapped={copied} from={<Copy />} to={<Check className='text-success' />} />
        {children}
      </Button>
      <span role='status' className='sr-only'>{copied ? copiedLabel : ''}</span>
    </>
  )
}
