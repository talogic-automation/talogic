import type { ReactElement } from 'react'
import type { IconProps } from '../icon/index.ts'
import { ICONS, type IconName } from './icon-catalogue.content.ts'
import { isIconName } from './icon-name.validator.ts'

/** The props of {@link DynamicIcon}: the icon props and the name of the icon. */
export interface DynamicIconProps extends IconProps {
  /** The kebab-case icon name, for example `arrow-right`. A stored name can be any string. */
  name: IconName | (string & Record<never, never>)
}

/**
 * Draws the icon with a name given at run time, for example in an icon picker. Static imports of the icon
 * components keep a bundle small, so use this component only when the name is data.
 *
 * @param props - The icon name and the icon props.
 * @returns The icon, or `null` when no icon has this name.
 */
export function DynamicIcon ({ name, ...props }: DynamicIconProps): ReactElement | null {
  if (!isIconName(name)) return null
  const NamedIcon = ICONS[name]

  return <NamedIcon {...props} />
}
