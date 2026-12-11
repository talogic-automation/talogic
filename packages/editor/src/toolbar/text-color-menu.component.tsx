import { TextColorIcon } from '@verogic/icons'
import { cn, Popover, PopoverContent, PopoverTrigger } from '@verogic/react'
import type { Editor } from '@tiptap/react'
import { useState } from 'react'
import type { RichTextLabels } from './rich-text-labels.content'
import { ToolbarButton } from './toolbar-button.component'

/** The text colours: verogic palette tokens, so they follow the light and dark themes. */
const COLORS: readonly string[] = ['red', 'orange', 'amber', 'green', 'teal', 'blue', 'violet', 'pink'].map((hue) => `var(--color-${hue}-600)`)

/** Props of {@link TextColorMenu}. */
export interface TextColorMenuProps {
  editor: Editor
  /** The colour of the text where the cursor is, or undefined for the default colour. */
  color:  string | undefined
  labels: RichTextLabels
}

/**
 * The text colour button and its swatches. The first swatch takes the colour away. HTML keeps the colour, Markdown
 * has no colour and drops it.
 *
 * @param props - The editor, the current colour and the labels.
 * @returns The button with its swatches.
 */
export function TextColorMenu ({ editor, color, labels }: TextColorMenuProps) {
  const [open, setOpen] = useState(false)

  function choose (next: string | undefined): void {
    if (next) editor.chain().focus().setColor(next).run()
    else editor.chain().focus().unsetColor().run()
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <ToolbarButton label={labels.textColor} icon={<TextColorIcon />} style={color ? { color } : undefined} />
      </PopoverTrigger>
      <PopoverContent align='start' className='w-auto p-2'>
        <div role='group' aria-label={labels.textColor} className='grid grid-cols-5 gap-1.5'>
          <button type='button' aria-label={labels.colorDefault} aria-pressed={color === undefined} className='size-7 cursor-pointer rounded-md border border-border bg-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-ring' onClick={() => { choose(undefined) }} />
          {COLORS.map((swatch) => (
            <button key={swatch} type='button' aria-label={swatch.slice(14, -5)} aria-pressed={color === swatch} className={cn('size-7 cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-ring')} style={{ background: swatch }} onClick={() => { choose(swatch) }} />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
