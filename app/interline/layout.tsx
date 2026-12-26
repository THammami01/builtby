import type { ReactNode } from 'react';
import { AppFrame } from '../AppFrame';
import { SOURCE } from './links';

export default function InterlineLayout({ children }: { children: ReactNode }) {
  return (
    <AppFrame
      path="/interline"
      name="Interline"
      logo={
        <>
          <span>i</span>nterline
        </>
      }
      source={SOURCE}
      links={[
        { href: '/interline/privacy', label: 'Privacy policy' },
        { href: SOURCE, label: 'Source code' },
        { href: '/interline/support', label: 'Support' },
      ]}
    >
      {children}
    </AppFrame>
  );
}
