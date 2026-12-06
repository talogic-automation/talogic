import { Moon, Sun } from 'lucide-react'
import type { ComponentProps } from 'react'
import type { ColourScheme } from '../../tokens'
import { Button, IconSwap } from '../button'

/** Props of {@link ColorModeToggle}. */
export interface ColorModeToggleProps extends Omit<ComponentProps<typeof Button>, 'children' | 'onClick'> {
  /** The colour scheme now on screen. */
  scheme:         ColourScheme
  /** Called with the other scheme when people press the toggle. Pass it to `ThemeRoot` or `themeAttributes`. */
  onSchemeChange: (scheme: ColourScheme) => void
  /** The name of the toggle for assistive technology. It names the dark mode, which is on when pressed. */
  label?:         string
}

/**
 * A button that switches between the light and the dark scheme. It is a toggle button (`aria-pressed`) and not a
 * menu, because the schemes are only light and dark: one press does the change, and the pressed state tells it.
 * The sun shows in the light scheme, the moon in the dark scheme, and the icons turn into each other.
 *
 * @param props - `scheme`, `onSchemeChange`, `label` and any button props.
 * @returns The toggle.
 */
export function ColorModeToggle ({ scheme, onSchemeChange, label = 'Dark mode', variant = 'ghost', size = 'icon', ...props }: ColorModeToggleProps) {
  const dark = scheme === 'dark'

  return (
    <Button
      type='button'
      data-slot='color-mode-toggle'
      variant={variant}
      size={size}
      aria-label={label}
      aria-pressed={dark}
      onClick={() => { onSchemeChange(dark ? 'light' : 'dark') }}
      {...props}
    >
      <IconSwap swapped={dark} from={<Sun />} to={<Moon />} />
    </Button>
  )
}
