import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import styles from './AppFrame.module.css';
import { MAKER_SITE, SITE_NAME } from './site';

interface AppFrameProps {
  /** Where the app's page is, like /interline. */
  path: string;
  name: string;
  /** The name as the address at the top spells it. */
  logo: ReactNode;
  /** Undefined until it's public, like any address in `links`: the link then says so. */
  source: string | undefined;
  /** The app's own colours for buttons. Without them, they're Interline's. */
  accent?: { color: string; hover: string; text: string };
  /** The footer's links: only the source code, unless the app has more pages. */
  links?: { href: string | undefined; label: string }[];
  children: ReactNode;
}

/** What every app's pages have in common: their address at the top, and the small print. */
export function AppFrame({ path, name, logo, source, accent, links = [{ href: source, label: 'Source code' }], children }: AppFrameProps) {
  const colors = accent && { '--accent': accent.color, '--accent-hover': accent.hover, '--on-accent': accent.text };

  return (
    <div style={colors as CSSProperties}>
      <header className={styles.header} data-long={path.length > 11}>
        <div className={styles.address}>
          <Link href="/">tarekhammami</Link>
          <span aria-hidden="true">/</span>
          <Link href={path} className={styles.logo}>
            {logo}
          </Link>
        </div>
        <To href={source}>Source code</To>
      </header>
      {children}
      <footer className={styles.footer}>
        <nav aria-label={name}>
          {links.map(({ href, label }) => (
            <To key={label} href={href}>
              {label}
            </To>
          ))}
        </nav>
        <p>
          <a href={MAKER_SITE}>{SITE_NAME}</a>
        </p>
      </footer>
    </div>
  );
}

/** A link, or its place while there's nowhere to go yet. */
function To({ href, children }: { href: string | undefined; children: ReactNode }) {
  return href ? <Link href={href}>{children}</Link> : <a>{children} (soon)</a>;
}
