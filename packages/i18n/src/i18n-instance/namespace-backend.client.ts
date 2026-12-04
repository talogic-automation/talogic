import type { Module } from 'i18next'
import type { LoadNamespace } from './create-i18n.contract.ts'

/**
 * An i18next backend in the promise form (`callbackApi: false`). i18next declares `BackendModule.read`
 * in the callback form only, so this type declares the promise form it also accepts.
 */
export interface PromiseBackendModule extends Module {
  type:        'backend'
  callbackApi: false
  init:        () => void
  read:        (locale: string, namespace: string) => Promise<Record<string, unknown>>
}

/**
 * Makes an i18next backend that loads each namespace with the app's own function.
 *
 * @param loadNamespace - Loads one namespace of one locale.
 * @returns The backend module, for `i18next.use`.
 */
export function namespaceBackend (loadNamespace: LoadNamespace): PromiseBackendModule {
  return {
    type:        'backend',
    callbackApi: false,
    init:        () => {},
    read:        (locale, namespace) => loadNamespace(locale, namespace),
  }
}
