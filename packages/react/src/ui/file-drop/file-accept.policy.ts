/**
 * Whether a file matches an `accept` list, in the format of the `accept` attribute of `<input type="file">`:
 * comma-separated extensions (`.pdf`), MIME types (`application/pdf`) and wildcards (`image/*`). An empty or
 * missing list accepts every file. Case is ignored.
 *
 * @param file - The name and MIME type of the file. A name is missing while a drag is still over the page.
 * @param file.name - The file name, with its extension.
 * @param file.type - The MIME type, empty when the browser does not know it.
 * @param accept - The accept list.
 * @returns True when the file matches one entry of the list.
 */
export function acceptsFile (file: { name?: string, type: string }, accept = ''): boolean {
  const rules = accept.split(',').map((rule) => rule.trim().toLowerCase()).filter(Boolean)
  if (rules.length === 0) return true
  const name = file.name?.toLowerCase()
  const type = file.type.toLowerCase()

  return rules.some((rule) => {
    if (rule.startsWith('.')) return Boolean(name?.endsWith(rule))
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1))

    return type === rule
  })
}

/**
 * Whether a drag that is still over the page can hold an accepted file. During a drag the browser shows only MIME
 * types, never names, so a list of extensions alone, or a file of unknown type, cannot be judged yet: the answer is
 * then true, and the drop filters the files.
 *
 * @param types - The MIME types of the dragged items. Empty strings stand for unknown types.
 * @param accept - The accept list (see {@link acceptsFile}).
 * @returns False only when every dragged item has a known type that the list refuses.
 */
export function mayAcceptDrag (types: readonly string[], accept = ''): boolean {
  const judgeable = accept.split(',').some((rule) => rule.trim() !== '' && !rule.trimStart().startsWith('.'))

  return !judgeable || types.length === 0 || types.some((type) => type === '' || acceptsFile({ type }, accept))
}
