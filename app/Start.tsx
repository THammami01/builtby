import type { ReactNode } from 'react';
import styles from './Start.module.css';

/** The button that gets the app, with a few words next to it. */
export function Start({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <div className={styles.start}>
      <a className={styles.button} href={href}>
        {label}
      </a>
      <p>{children}</p>
    </div>
  );
}
