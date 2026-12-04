/**
 * Gives the component name of an icon: PascalCase with an `Icon` suffix.
 *
 * @param name - The kebab-case icon name, for example `arrow-right`.
 * @returns The component name, for example `ArrowRightIcon`.
 */
export function toComponentName (name: string): string {
  return `${name.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join('')}Icon`
}
