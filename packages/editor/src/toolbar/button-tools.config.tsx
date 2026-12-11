import { AlignCenterIcon, AlignJustifyIcon, AlignLeftIcon, AlignRightIcon, BlockquoteIcon, BoldIcon, ClearFormattingIcon, CodeBlockIcon, CodeInlineIcon, HighlightIcon, HorizontalRuleIcon, IndentIcon, ItalicIcon, ListChecksIcon, ListIcon, ListOrderedIcon, OutdentIcon, RedoIcon, StrikethroughIcon, SubscriptIcon, SuperscriptIcon, UnderlineIcon, UndoIcon } from '@verogic/icons'
import type { Editor } from '@tiptap/react'
import type { ReactNode } from 'react'
import type { RichTextTool } from './rich-text-tool.contract'

/** A toolbar tool that is one button: it runs a command, and may show as pressed. */
export interface ButtonTool {
  icon:      ReactNode
  /** The key chord, shown in the tooltip, such as `Mod-B`. */
  shortcut?: string
  run:       (editor: Editor) => void
  canRun:    (editor: Editor) => boolean
  isActive?: (editor: Editor) => boolean
}

/** The tools that open a menu or a popover instead of running one command. */
export type MenuTool = 'heading' | 'link' | 'table' | 'textColor'

const chain = (editor: Editor) => editor.chain().focus()

/**
 * Moves a list item in or out, for a bulleted, numbered or check list.
 *
 * @param editor - The editor.
 * @param direction - `in` to indent, `out` to outdent.
 * @param dryRun - True to only check that the move can run.
 * @returns Whether the move ran, or can run.
 */
function moveListItem (editor: Editor, direction: 'in' | 'out', dryRun: boolean): boolean {
  const command = direction === 'in' ? 'sinkListItem' : 'liftListItem'

  return ['listItem', 'taskItem'].some((type) => (dryRun ? editor.can()[command](type) : chain(editor)[command](type).run()))
}

/** The button tools, by tool. */
export const BUTTON_TOOLS: Readonly<Record<Exclude<RichTextTool, MenuTool>, ButtonTool>> = {
  undo:            { icon: <UndoIcon />, shortcut: 'Mod-Z', run: (editor) => chain(editor).undo().run(), canRun: (editor) => editor.can().undo() },
  redo:            { icon: <RedoIcon />, shortcut: 'Mod-Shift-Z', run: (editor) => chain(editor).redo().run(), canRun: (editor) => editor.can().redo() },
  bold:            { icon: <BoldIcon />, shortcut: 'Mod-B', run: (editor) => chain(editor).toggleBold().run(), canRun: (editor) => editor.can().toggleBold(), isActive: (editor) => editor.isActive('bold') },
  italic:          { icon: <ItalicIcon />, shortcut: 'Mod-I', run: (editor) => chain(editor).toggleItalic().run(), canRun: (editor) => editor.can().toggleItalic(), isActive: (editor) => editor.isActive('italic') },
  underline:       { icon: <UnderlineIcon />, shortcut: 'Mod-U', run: (editor) => chain(editor).toggleUnderline().run(), canRun: (editor) => editor.can().toggleUnderline(), isActive: (editor) => editor.isActive('underline') },
  strike:          { icon: <StrikethroughIcon />, shortcut: 'Mod-Shift-S', run: (editor) => chain(editor).toggleStrike().run(), canRun: (editor) => editor.can().toggleStrike(), isActive: (editor) => editor.isActive('strike') },
  code:            { icon: <CodeInlineIcon />, shortcut: 'Mod-E', run: (editor) => chain(editor).toggleCode().run(), canRun: (editor) => editor.can().toggleCode(), isActive: (editor) => editor.isActive('code') },
  subscript:       { icon: <SubscriptIcon />, shortcut: 'Mod-,', run: (editor) => chain(editor).toggleSubscript().run(), canRun: (editor) => editor.can().toggleSubscript(), isActive: (editor) => editor.isActive('subscript') },
  superscript:     { icon: <SuperscriptIcon />, shortcut: 'Mod-.', run: (editor) => chain(editor).toggleSuperscript().run(), canRun: (editor) => editor.can().toggleSuperscript(), isActive: (editor) => editor.isActive('superscript') },
  highlight:       { icon: <HighlightIcon />, shortcut: 'Mod-Shift-H', run: (editor) => chain(editor).toggleHighlight().run(), canRun: (editor) => editor.can().toggleHighlight(), isActive: (editor) => editor.isActive('highlight') },
  clearFormatting: { icon: <ClearFormattingIcon />, run: (editor) => chain(editor).unsetAllMarks().clearNodes().run(), canRun: (editor) => editor.can().unsetAllMarks() },
  bulletList:      { icon: <ListIcon />, shortcut: 'Mod-Shift-8', run: (editor) => chain(editor).toggleBulletList().run(), canRun: (editor) => editor.can().toggleBulletList(), isActive: (editor) => editor.isActive('bulletList') },
  orderedList:     { icon: <ListOrderedIcon />, shortcut: 'Mod-Shift-7', run: (editor) => chain(editor).toggleOrderedList().run(), canRun: (editor) => editor.can().toggleOrderedList(), isActive: (editor) => editor.isActive('orderedList') },
  taskList:        { icon: <ListChecksIcon />, shortcut: 'Mod-Shift-9', run: (editor) => chain(editor).toggleTaskList().run(), canRun: (editor) => editor.can().toggleTaskList(), isActive: (editor) => editor.isActive('taskList') },
  indent:          { icon: <IndentIcon />, shortcut: 'Tab', run: (editor) => { moveListItem(editor, 'in', false) }, canRun: (editor) => moveListItem(editor, 'in', true) },
  outdent:         { icon: <OutdentIcon />, shortcut: 'Shift-Tab', run: (editor) => { moveListItem(editor, 'out', false) }, canRun: (editor) => moveListItem(editor, 'out', true) },
  blockquote:      { icon: <BlockquoteIcon />, shortcut: 'Mod-Shift-B', run: (editor) => chain(editor).toggleBlockquote().run(), canRun: (editor) => editor.can().toggleBlockquote(), isActive: (editor) => editor.isActive('blockquote') },
  codeBlock:       { icon: <CodeBlockIcon />, shortcut: 'Mod-Alt-C', run: (editor) => chain(editor).toggleCodeBlock().run(), canRun: (editor) => editor.can().toggleCodeBlock(), isActive: (editor) => editor.isActive('codeBlock') },
  horizontalRule:  { icon: <HorizontalRuleIcon />, run: (editor) => chain(editor).setHorizontalRule().run(), canRun: (editor) => editor.can().setHorizontalRule() },
  alignLeft:       { icon: <AlignLeftIcon />, shortcut: 'Mod-Shift-L', run: (editor) => chain(editor).setTextAlign('left').run(), canRun: (editor) => editor.can().setTextAlign('left'), isActive: (editor) => editor.isActive({ textAlign: 'left' }) },
  alignCenter:     { icon: <AlignCenterIcon />, shortcut: 'Mod-Shift-E', run: (editor) => chain(editor).setTextAlign('center').run(), canRun: (editor) => editor.can().setTextAlign('center'), isActive: (editor) => editor.isActive({ textAlign: 'center' }) },
  alignRight:      { icon: <AlignRightIcon />, shortcut: 'Mod-Shift-R', run: (editor) => chain(editor).setTextAlign('right').run(), canRun: (editor) => editor.can().setTextAlign('right'), isActive: (editor) => editor.isActive({ textAlign: 'right' }) },
  alignJustify:    { icon: <AlignJustifyIcon />, shortcut: 'Mod-Shift-J', run: (editor) => chain(editor).setTextAlign('justify').run(), canRun: (editor) => editor.can().setTextAlign('justify'), isActive: (editor) => editor.isActive({ textAlign: 'justify' }) },
}
