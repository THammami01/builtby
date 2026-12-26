import type { ReactNode } from 'react';
import { AppFrame } from '../AppFrame';
import { SOURCE } from './links';

/** The colours of the extension's own SAVE button. */
const ACCENT = { color: '#b484ec', hover: '#a56ee6', text: '#2c2039' };

export default function TabsSaverLayout({ children }: { children: ReactNode }) {
  return (
    <AppFrame
      path="/tabs-saver"
      name="Chrome Tabs Saver"
      logo="tabs-saver"
      source={SOURCE}
      accent={ACCENT}
      links={[
        { href: '/tabs-saver/privacy', label: 'Privacy policy' },
        { href: SOURCE, label: 'Source code' },
        { href: '/tabs-saver/support', label: 'Support' },
      ]}
    >
      {children}
    </AppFrame>
  );
}
