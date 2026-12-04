import type { ReactNode } from 'react'

/** One choice of a {@link Combobox}. */
export interface ComboboxOption {
  /** The value the app stores, unique in the list, such as an id or an e-mail address. */
  value:        string
  /** The text in the list, in the input of a single combobox and in the tag of a multiple one. */
  label:        string
  /** A second line in the list, such as the e-mail address of a contact. It is searched too. */
  description?: string
  /** An icon or avatar before the label. */
  icon?:        ReactNode
  /** Shows the choice but blocks it. */
  disabled?:    boolean
}

/** Loads the choices that match a query, for a {@link Combobox} that searches a server. */
export type ComboboxLoader = (query: string, context: { signal: AbortSignal }) => Promise<ComboboxOption[]>
