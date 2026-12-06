import type { RichTextToolbarItem } from './rich-text-tool.contract'

/**
 * Ready-made toolbars. `minimal` suits a comment box, `standard` a notes app and `full` a document editor. Pass
 * one as `tools`, or spread it and add or drop tools.
 */
export const RICH_TEXT_PRESETS = {
  minimal:  ['bold', 'italic', 'link', '|', 'bulletList', 'orderedList'],
  standard: ['undo', 'redo', '|', 'heading', '|', 'bold', 'italic', 'underline', 'strike', 'code', '|', 'bulletList', 'orderedList', 'taskList', '|', 'blockquote', 'codeBlock', 'link'],
  full:     [
    'undo', 'redo', '|', 'heading', '|',
    'bold', 'italic', 'underline', 'strike', 'code', 'subscript', 'superscript', 'highlight', 'textColor', 'clearFormatting', '|',
    'bulletList', 'orderedList', 'taskList', 'outdent', 'indent', '|',
    'alignLeft', 'alignCenter', 'alignRight', 'alignJustify', '|',
    'blockquote', 'codeBlock', 'horizontalRule', 'link', 'table',
  ],
} as const satisfies Record<string, readonly RichTextToolbarItem[]>
