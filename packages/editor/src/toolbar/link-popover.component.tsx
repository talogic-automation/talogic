import { LinkIcon } from '@verogic/icons'
import { Button, Input, Popover, PopoverContent, PopoverTrigger } from '@verogic/react'
import type { Editor } from '@tiptap/react'
import { type FormEvent, useState } from 'react'
import type { RichTextLabels } from './rich-text-labels.content'
import { ToolbarButton } from './toolbar-button.component'

/** Props of {@link LinkPopover}. */
export interface LinkPopoverProps {
  editor: Editor
  /** The address of the link where the cursor is, or undefined outside a link. */
  href:   string | undefined
  labels: RichTextLabels
}

/**
 * The link button and its popover: type an address to link the selected text, or remove the link under the cursor.
 *
 * @param props - The editor, the current link address and the labels.
 * @returns The button with its popover.
 */
export function LinkPopover ({ editor, href, labels }: LinkPopoverProps) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')

  function apply (event: FormEvent): void {
    event.preventDefault()
    const address = draft.trim()
    const chain = editor.chain().focus().extendMarkRange('link')
    if (address) chain.setLink({ href: address }).run()
    else chain.unsetLink().run()
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={(next) => { setOpen(next); if (next) setDraft(href ?? '') }}>
      <PopoverTrigger asChild>
        <ToolbarButton label={labels.link} icon={<LinkIcon />} shortcut='Mod-K' pressed={href !== undefined} />
      </PopoverTrigger>
      <PopoverContent align='start' className='w-80'>
        <form className='flex flex-col gap-2' onSubmit={apply}>
          <Input aria-label={labels.linkUrl} type='url' inputMode='url' placeholder='https://' value={draft} onChange={(event) => { setDraft(event.target.value) }} />
          <div className='flex justify-end gap-2'>
            {href !== undefined && (
              <Button type='button' variant='ghost' size='sm' onClick={() => { editor.chain().focus().extendMarkRange('link').unsetLink().run(); setOpen(false) }}>{labels.linkRemove}</Button>
            )}
            <Button type='submit' size='sm'>{labels.linkApply}</Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}
