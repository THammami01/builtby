import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import styles from './AppFrame.module.css';

interface AppFrameProps {
  /** Where the app's page is, like /interline. */
  path: string;
  name: string;
  /** The name as the address at the top spells it. */
  logo: ReactNode;
  source: string;
  /** The app's own colours for buttons. Without them, they're Interline's. */
  accent?: { color: string; hover: string; text: string };
  /** The footer's links: only the source code, unless the app has more pages. */
  links?: { href: string; label: string }[];
  children: ReactNode;
}

/** What every app's pages have in common: their address at the top, and the small print. */
export function AppFrame({ path, name, logo, source, accent, links = [{ href: source, label: 'Source code' }], children }: AppFrameProps) {
  const colors = accent && { '--accent': accent.color, '--accent-hover': accent.hover, '--on-accent': accent.text };

  return (
    <div style={colors as CSSProperties}>
      <header className={styles.header}>
        <div className={styles.address}>
          <Link href="/">tarekhammami</Link>
          <span aria-hidden="true">/</span>
          <Link href={path} className={styles.logo}>
            {logo}
          </Link>
        </div>
        <a href={source}>Source code</a>
      </header>
      {children}
      <footer className={styles.footer}>
        <nav aria-label={name}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <p>Built by Tarek Hammami</p>
      </footer>
    </div>
  );
}
