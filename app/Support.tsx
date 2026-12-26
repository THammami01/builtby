import type { ReactNode } from 'react';
import { Facts } from './Facts';
import { EMAIL } from './site';
import styles from './Support.module.css';

interface SupportProps {
  /** The mailto: link, with the app in its subject. */
  href: string;
  /** What to say in the email. */
  ask: string;
  /** Short answers, each a Fact. */
  children: ReactNode;
}

/** An app's support page: the address to write to, then short answers. */
export function Support({ href, ask, children }: SupportProps) {
  const [name, domain] = EMAIL.split('@');

  return (
    <main className={styles.support}>
      <div className={styles.write}>
        <h1>
          Stuck? Write to{' '}
          <a href={href}>
            {name}@<wbr />
            {domain}
          </a>
        </h1>
        <p>{ask}</p>
      </div>

      <h2 className="visually-hidden">Short answers</h2>
      <Facts>{children}</Facts>
    </main>
  );
}
