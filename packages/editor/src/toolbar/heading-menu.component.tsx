import { Heading1Icon, Heading2Icon, Heading3Icon, Heading4Icon, Heading5Icon, Heading6Icon, ParagraphIcon } from '@verogic/icons'
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@verogic/react'
import type { Editor } from '@tiptap/react'
import type { ReactNode } from 'react'
import type { RichTextLabels } from './rich-text-labels.content'
import { ToolbarButton } from './toolbar-button.component'

type Level = 1 | 2 | 3 | 4 | 5 | 6

const LEVELS: readonly { level: 0 | Level, icon: ReactNode, label: keyof RichTextLabels, text: string }[] = [
  { level: 0, icon: <ParagraphIcon />, label: 'paragraph', text: 'text-sm' },
  { level: 1, icon: <Heading1Icon />, label: 'heading1', text: 'text-xl font-semibold' },
  { level: 2, icon: <Heading2Icon />, label: 'heading2', text: 'text-lg font-semibold' },
  { level: 3, icon: <Heading3Icon />, label: 'heading3', text: 'text-base font-semibold' },
  { level: 4, icon: <Heading4Icon />, label: 'heading4', text: 'text-sm font-semibold' },
  { level: 5, icon: <Heading5Icon />, label: 'heading5', text: 'text-sm font-medium' },
  { level: 6, icon: <Heading6Icon />, label: 'heading6', text: 'text-xs font-medium uppercase' },
]

/** Props of {@link HeadingMenu}. */
export interface HeadingMenuProps {
  editor: Editor
  /** The heading level where the cursor is, or 0 for a paragraph. */
  level:  number
  labels: RichTextLabels
}

/**
 * The text style menu: paragraph or heading 1 to 6. Its button shows the style where the cursor is.
 *
 * @param props - The editor, the current level and the labels.
 * @returns The menu.
 */
export function HeadingMenu ({ editor, level, labels }: HeadingMenuProps) {
  const current = LEVELS.find((entry) => entry.level === level) ?? LEVELS[0]

  function choose (value: string): void {
    const next = Number(value)
    if (next === 0) editor.chain().focus().setParagraph().run()
    else editor.chain().focus().setHeading({ level: next as Level }).run()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ToolbarButton label={`${labels.heading}: ${labels[current?.label ?? 'paragraph']}`} icon={current?.icon} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='start'>
        <DropdownMenuRadioGroup value={String(level)} onValueChange={choose}>
          {LEVELS.map((entry) => (
            <DropdownMenuRadioItem key={entry.level} value={String(entry.level)} className={entry.text}>{labels[entry.label]}</DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
