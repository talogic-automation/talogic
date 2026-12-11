import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@verogic/react'
import type { ComponentProps, ReactNode } from 'react'

/** Props of {@link ToolbarButton}. */
export interface ToolbarButtonProps extends Omit<ComponentProps<typeof Button>, 'children'> {
  /** The name of the action. It names the button and shows in its tooltip. */
  label:     string
  icon:      ReactNode
  /** The key chord, such as `Mod-B`. */
  shortcut?: string
  /** Whether the format is on where the cursor is. Undefined for a button that is never pressed. */
  pressed?:  boolean
}

const IS_APPLE = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent)
const MOD_KEY = IS_APPLE ? '⌘' : 'Ctrl'
const ALT_KEY = IS_APPLE ? '⌥' : 'Alt'
const MOD_ARIA = IS_APPLE ? 'Meta' : 'Control'

/**
 * A toolbar icon button with a tooltip that names it and shows its shortcut.
 *
 * @param props - `label`, `icon`, `shortcut`, `pressed` and any button props.
 * @returns The button in its tooltip.
 */
export function ToolbarButton ({ label, icon, shortcut, pressed, ...props }: ToolbarButtonProps) {
  const keys = shortcut?.replace('Mod', () => MOD_KEY).replace('Alt', () => ALT_KEY).replaceAll('-', '+')

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type='button'
          variant='ghost'
          size='icon-sm'
          aria-label={label}
          aria-pressed={pressed}
          aria-keyshortcuts={shortcut?.replace('Mod', () => MOD_ARIA).replaceAll('-', '+')}
          data-active={pressed || undefined}
          className='data-active:bg-brand-soft data-active:text-brand-text [&_svg]:size-[18px]'
          onMouseDown={(event) => { event.preventDefault() }}
          {...props}
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}{keys && <span className='ms-2 opacity-70'>{keys}</span>}</TooltipContent>
    </Tooltip>
  )
}
