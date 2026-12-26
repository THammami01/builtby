import type { ReactNode } from 'react';
import styles from './FirstScreen.module.css';

interface FirstScreenProps {
  /** The app, drawn so that it can be tried. */
  stage: ReactNode;
  /** What to try next, read out as it changes. */
  hint: ReactNode;
  children: ReactNode;
}

/** An app's first screen: its stage, with `children` and what to try in the bar under it. */
export function FirstScreen({ stage, hint, children }: FirstScreenProps) {
  return (
    <div className={styles.screen}>
      <div className={styles.stage}>{stage}</div>
      <div className={styles.bar}>
        <p className={styles.hint} role="status">
          {hint}
        </p>
        {children}
      </div>
    </div>
  );
}
