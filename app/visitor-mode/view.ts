import type { Size } from './sizes';

export type Theme = 'light' | 'dark';

export interface View {
  /** Whether the profile shows as visitors see it. */
  on: boolean;
  theme: Theme;
  /** The size that was picked in the bar, or null for the full window. */
  size: Size | null;
  /** Whether the bar is out of the way. */
  collapsed: boolean;
}

export const INITIAL: View = { on: false, theme: 'light', size: null, collapsed: false };

/** Turned on or off, it starts over, except for the size: the extension remembers that. */
export const turn = (on: boolean, { size }: View): View => ({ ...INITIAL, on, size });

export function hint({ on, theme, size, collapsed }: View): string {
  if (!on) return 'What only you see is in coral. Turn on the switch to hide it.';
  if (collapsed) return 'Nothing in the way now. Press Read only to get the bar back.';
  if (size) return 'The page really gets this size. It’s only drawn smaller if it doesn’t fit.';
  if (theme === 'dark') return 'For visitors who have LinkedIn in dark. Now try a phone, in the menu.';
  return 'This is what visitors see. Try dark, or another screen, in the bar.';
}
