/**
 * The look of the text inside the editor: headings, lists, check lists, quotes, code, tables, links and the
 * placeholder, from the talogic tokens. ProseMirror renders plain elements, so the classes target them from the
 * content box.
 */
export const editorContentClassName = [
  '[&_.ProseMirror]:min-h-40 [&_.ProseMirror]:px-4 [&_.ProseMirror]:py-3 [&_.ProseMirror]:outline-none [&_.ProseMirror]:text-sm [&_.ProseMirror]:leading-relaxed',
  '[&_.ProseMirror>*+*]:mt-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold',
  '[&_h4]:text-base [&_h4]:font-semibold [&_h5]:text-sm [&_h5]:font-semibold [&_h6]:text-xs [&_h6]:font-semibold [&_h6]:uppercase',
  '[&_ul]:list-disc [&_ul]:ps-6 [&_ol]:list-decimal [&_ol]:ps-6 [&_li>p]:my-0.5',
  '[&_ul[data-type=taskList]]:list-none [&_ul[data-type=taskList]]:ps-1 [&_ul[data-type=taskList]>li]:flex [&_ul[data-type=taskList]>li]:gap-2',
  '[&_ul[data-type=taskList]>li>label]:mt-0.5 [&_ul[data-type=taskList]>li>label]:flex-none [&_ul[data-type=taskList]>li>label>input]:size-4 [&_ul[data-type=taskList]>li>label>input]:accent-(--color-brand) [&_ul[data-type=taskList]>li>div]:flex-1',
  '[&_li[data-checked=true]>div]:text-muted-foreground [&_li[data-checked=true]>div]:line-through',
  '[&_blockquote]:border-s-4 [&_blockquote]:border-brand-soft [&_blockquote]:ps-4 [&_blockquote]:text-muted-foreground',
  '[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.9em]',
  '[&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-muted [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-[13px]',
  '[&_hr]:my-4 [&_hr]:border-border [&_a]:text-brand-text [&_a]:underline [&_a]:underline-offset-2 [&_mark]:rounded-sm [&_mark]:bg-warning-soft [&_mark]:px-0.5',
  '[&_table]:w-full [&_table]:border-collapse [&_table]:table-fixed [&_td]:border [&_td]:border-border [&_td]:p-2 [&_td]:align-top',
  '[&_th]:border [&_th]:border-border [&_th]:bg-muted [&_th]:p-2 [&_th]:text-start [&_th]:font-semibold [&_.selectedCell]:bg-brand-soft',
  '[&_.is-editor-empty:first-child]:before:pointer-events-none [&_.is-editor-empty:first-child]:before:float-start [&_.is-editor-empty:first-child]:before:h-0',
  '[&_.is-editor-empty:first-child]:before:text-muted-foreground [&_.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]',
].join(' ')
