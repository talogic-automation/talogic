import { cn } from '@talogic/react'
import { type Editor, EditorContent, type Extensions, useEditor } from '@tiptap/react'
import { useEffect } from 'react'
import { DEFAULT_RICH_TEXT_LABELS, EditorToolbar, RICH_TEXT_PRESETS, type RichTextLabels, type RichTextToolbarItem } from '../toolbar'
import { createEditorExtensions } from './editor-extensions.config'
import { editorContentClassName } from './editor-content.recipe'

/** The text format the editor reads and writes. */
export type RichTextFormat = 'markdown' | 'html'

/** Props of {@link RichTextEditor}. */
export interface RichTextEditorProps {
  /** The toolbar tools, in order, with `|` between groups. Default: `RICH_TEXT_PRESETS.standard`. An empty list hides the toolbar. */
  'tools'?:            readonly RichTextToolbarItem[]
  /** The content, for a controlled editor. A new value replaces the content when it differs from what the editor holds. */
  'value'?:            string
  /** The first content, for an uncontrolled editor. */
  'defaultValue'?:     string
  /** The format of `value`, `defaultValue` and `onChange`. Default `markdown`. */
  'format'?:           RichTextFormat
  /** Called with the content, in `format`, after each change. */
  'onChange'?:         (value: string) => void
  /** The text shown while the editor is empty. */
  'placeholder'?:      string
  /** False to show the content read-only, without the toolbar. Default true. */
  'editable'?:         boolean
  /** Words to replace in the toolbar, such as a translation. */
  'labels'?:           Partial<RichTextLabels>
  /** Extra TipTap extensions, such as mentions or wiki links. */
  'extensions'?:       Extensions
  /** Called once the TipTap editor exists, for an app that needs its commands, such as a word count. */
  'onEditorReady'?:    (editor: Editor) => void
  /** The accessible name of the text box. */
  'aria-label'?:       string
  'className'?:        string
  /** The class of the scrolling text area, such as a height. */
  'contentClassName'?: string
}

/**
 * The talogic rich-text editor, on TipTap: a toolbar with the tools you choose and the text under it. It reads and
 * writes Markdown (default) or HTML. Every format the full toolbar offers is always loaded, so content keeps its
 * formats whatever tools show: pick tools for the task, not for the content.
 *
 * @param props - `tools`, `value` or `defaultValue`, `format`, `onChange`, `placeholder`, `editable`, `labels`,
 *   `extensions`, `onEditorReady` and an `aria-label`.
 * @returns The editor.
 */
export function RichTextEditor ({ tools = RICH_TEXT_PRESETS.standard, value, defaultValue, format = 'markdown', onChange, placeholder, editable = true, labels, extensions = [], onEditorReady, 'aria-label': label, className, contentClassName }: RichTextEditorProps) {
  const editor = useEditor({
    extensions:                  [...createEditorExtensions(placeholder), ...extensions],
    content:                     value ?? defaultValue ?? '',
    contentType:                 format,
    editable,
    immediatelyRender:           true,
    shouldRerenderOnTransaction: false,
    editorProps:                 { attributes: { 'role': 'textbox', 'aria-multiline': 'true', ...(label && { 'aria-label': label }) } },
    onCreate:                    ({ editor: created }) => onEditorReady?.(created),
    onUpdate:                    ({ editor: changed }) => onChange?.(readContent(changed, format)),
  })

  useEffect(() => {
    if (value === undefined || value === readContent(editor, format)) return
    editor.commands.setContent(value, { contentType: format, emitUpdate: false })
  }, [editor, value, format])

  useEffect(() => { editor.setEditable(editable) }, [editor, editable])

  const words = { ...DEFAULT_RICH_TEXT_LABELS, ...labels }

  return (
    <div data-slot='rich-text-editor' className={cn('flex flex-col overflow-hidden rounded-md border border-input bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/25', className)}>
      {editable && tools.length > 0 && <EditorToolbar editor={editor} items={tools} labels={words} />}
      <EditorContent editor={editor} className={cn('flex-1 overflow-y-auto', editorContentClassName, contentClassName)} />
    </div>
  )
}

/**
 * The editor's content in a format.
 *
 * @param editor - The editor.
 * @param format - `markdown` or `html`.
 * @returns The content.
 */
function readContent (editor: Editor, format: RichTextFormat): string {
  return format === 'markdown' ? editor.getMarkdown() : editor.getHTML()
}
