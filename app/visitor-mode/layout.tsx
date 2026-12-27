import type { ReactNode } from 'react';
import { AppFrame } from '../AppFrame';
import { SOURCE } from './links';

/** The colours of the extension's own bar. */
const ACCENT = { color: '#8a2a5c', hover: '#6b1f47', text: '#ffffff' };

export default function VisitorModeLayout({ children }: { children: ReactNode }) {
  return (
    <AppFrame
      path="/visitor-mode"
      name="Visitor Mode for LinkedIn"
      logo="visitor-mode"
      source={SOURCE}
      accent={ACCENT}
      links={[
        { href: '/visitor-mode/privacy', label: 'Privacy policy' },
        { href: SOURCE, label: 'Source code' },
        { href: '/visitor-mode/support', label: 'Support' },
      ]}
    >
      {children}
    </AppFrame>
  );
}
