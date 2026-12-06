/** A tool of the rich-text toolbar. */
export type RichTextTool =
  | 'undo' | 'redo' |
  'heading' |
  'bold' | 'italic' | 'underline' | 'strike' | 'code' | 'subscript' | 'superscript' | 'highlight' | 'textColor' | 'clearFormatting' |
  'bulletList' | 'orderedList' | 'taskList' | 'indent' | 'outdent' |
  'blockquote' | 'codeBlock' | 'horizontalRule' |
  'link' | 'table' |
  'alignLeft' | 'alignCenter' | 'alignRight' | 'alignJustify'

/** An item of the toolbar: a tool, or `|` for a separator between groups. */
export type RichTextToolbarItem = RichTextTool | '|'
