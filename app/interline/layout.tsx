import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './layout.module.css';
import { SOURCE } from './links';

/** What Interline's pages have in common: their address at the top, and the small print. */
export default function InterlineLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.address}>
          <Link href="/">tarekhammami</Link>
          <span aria-hidden="true">/</span>
          <Link href="/interline" className={styles.logo}>
            <span>i</span>nterline
          </Link>
        </div>
        <a href={SOURCE}>Source code</a>
      </header>
      {children}
      <footer className={styles.footer}>
        <nav aria-label="Interline">
          <Link href="/interline/privacy">Privacy policy</Link>
          <a href={SOURCE}>Source code</a>
          <Link href="/interline/support">Support</Link>
        </nav>
        <p>Built by Tarek Hammami. Not made or endorsed by YouTube or Google.</p>
      </footer>
    </>
  );
}
