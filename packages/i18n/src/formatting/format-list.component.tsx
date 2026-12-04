import { useFormatList } from './format-list.hook.ts'

/** Props of {@link FormatList}: the items and any `Intl.ListFormatOptions`. */
export interface FormatListProps extends Intl.ListFormatOptions {
  /** The items. */
  items: Iterable<string>
}

/**
 * Writes a list in the current locale as plain text, such as "A, B and C".
 *
 * @param props - The items, the list `type` (conjunction, disjunction, unit) and `style`.
 * @returns The formatted list.
 */
export function FormatList ({ items, ...options }: FormatListProps) {
  return <>{useFormatList()(items, options)}</>
}
