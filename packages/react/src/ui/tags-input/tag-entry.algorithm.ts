/** The characters that end one tag and start the next, in typed or pasted text. */
export const TAG_DELIMITERS = /[,;\n\t]/

/**
 * Splits typed or pasted text into tags: on commas, semicolons, new lines and tabs, trimmed, without empty parts.
 *
 * @param text - The text.
 * @returns The tags in the text, in order.
 */
export function splitTags (text: string): string[] {
  return text.split(TAG_DELIMITERS).map((part) => part.trim()).filter(Boolean)
}

/** The rules of {@link addTags}. */
export interface TagRules {
  /** The most tags the list can hold. */
  max?:             number
  /** Accepts or refuses one tag, for example a check of an e-mail address. */
  validate?:        (tag: string) => boolean
  /** Keeps a tag that is already in the list. Default false: the same text, ignoring case, is skipped. */
  allowDuplicates?: boolean
}

/** The result of {@link addTags}. */
export interface TagAddition {
  /** The new list. */
  tags:     string[]
  /** The candidates that `validate` refused, or that did not fit under `max`. */
  rejected: string[]
}

/**
 * Adds candidates to a tag list under the rules. A duplicate is skipped, not rejected: it is already there.
 *
 * @param current - The tags in the list now.
 * @param candidates - The tags to add, in order.
 * @param rules - `max`, `validate` and `allowDuplicates`.
 * @returns The new list and the refused candidates.
 */
export function addTags (current: readonly string[], candidates: readonly string[], rules: TagRules = {}): TagAddition {
  const tags = [...current]
  const rejected: string[] = []
  for (const candidate of candidates) {
    if (!rules.allowDuplicates && tags.some((tag) => tag.toLowerCase() === candidate.toLowerCase())) continue
    if ((rules.validate && !rules.validate(candidate)) || (rules.max !== undefined && tags.length >= rules.max)) {
      rejected.push(candidate)
      continue
    }
    tags.push(candidate)
  }

  return { tags, rejected }
}
