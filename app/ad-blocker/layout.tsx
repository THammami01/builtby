import type { ReactNode } from 'react';
import { AppFrame } from '../AppFrame';
import { SOURCE } from './links';

const ACCENT = { color: '#cc0000', hover: '#a80000', text: '#ffffff' };

export default function AdBlockerLayout({ children }: { children: ReactNode }) {
  return (
    <AppFrame
      path="/ad-blocker"
      name="YouTube Ad Blocker"
      logo="ad-blocker"
      source={SOURCE}
      accent={ACCENT}
    >
      {children}
    </AppFrame>
  );
}
