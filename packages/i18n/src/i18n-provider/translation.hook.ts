import type { FlatNamespace, TFunction } from 'i18next'
import { type FallbackNs, useTranslation } from 'react-i18next'

/**
 * Gives the `t` function of a namespace. The keys are typed when the app declares its resources
 * with i18next `CustomTypeOptions` (see the README). The namespace loads on first use; until then
 * the component suspends, so put a `Suspense` boundary above it.
 *
 * @param namespace - The namespace. Default: the default namespace.
 * @returns The typed `t` function. The component renders again when the locale changes.
 */
export function useT<const Ns extends FlatNamespace | undefined = undefined> (namespace?: Ns): TFunction<FallbackNs<Ns>> {
  return useTranslation(namespace).t
}
