import { ICONS, type IconName } from './icon-catalogue.content.ts'

/**
 * Tells if a string is the name of an icon.
 *
 * @param name - The string to check.
 * @returns `true` when the catalogue has an icon with this name.
 */
export function isIconName (name: string): name is IconName {
  return Object.hasOwn(ICONS, name)
}
