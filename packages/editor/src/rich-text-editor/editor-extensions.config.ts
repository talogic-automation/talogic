import Highlight from '@tiptap/extension-highlight'
import { ListKit } from '@tiptap/extension-list'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { TableKit } from '@tiptap/extension-table'
import TextAlign from '@tiptap/extension-text-align'
import { TextStyleKit } from '@tiptap/extension-text-style'
import { Placeholder } from '@tiptap/extensions'
import { Markdown } from '@tiptap/markdown'
import type { Extensions } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

/**
 * The TipTap extensions behind every toolbar tool, so content keeps its formats whatever toolbar shows. StarterKit's
 * own lists give way to ListKit, which adds check lists.
 *
 * @param placeholder - The text shown while the editor is empty. Default: none.
 * @returns The extensions.
 */
export function createEditorExtensions (placeholder = ''): Extensions {
  return [
    StarterKit.configure({ bulletList: false, orderedList: false, listItem: false, listKeymap: false, link: { openOnClick: false, autolink: true, defaultProtocol: 'https' } }),
    ListKit.configure({ taskItem: { nested: true } }),
    TableKit.configure({ table: { resizable: false } }),
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    TextStyleKit.configure({ backgroundColor: false, fontFamily: false, fontSize: false, lineHeight: false }),
    Highlight,
    Subscript,
    Superscript,
    Placeholder.configure({ placeholder }),
    Markdown,
  ]
}
