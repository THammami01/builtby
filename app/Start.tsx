import type { ReactNode } from 'react';
import styles from './Start.module.css';

/** The button that gets the app, with a few words next to it. Without an address, it holds the button's place. */
export function Start({ href, label, children }: { href: string | undefined; label: string; children: ReactNode }) {
  return (
    <div className={styles.start}>
      <a className={styles.button} href={href}>
        {href ? label : 'Coming soon'}
      </a>
      <p>{children}</p>
    </div>
  );
}
