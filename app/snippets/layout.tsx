import type { ReactNode } from 'react';
import { AppFrame } from '../AppFrame';
import { SOURCE } from './links';

/** The blue of React's logo, which is the extension's icon. */
const ACCENT = { color: '#61dafb', hover: '#30cdf9', text: '#0a0a0a' };

export default function SnippetsLayout({ children }: { children: ReactNode }) {
  return (
    <AppFrame path="/snippets" name="React TS Code Snippets" logo="snippets" source={SOURCE} accent={ACCENT}>
      {children}
    </AppFrame>
  );
}
