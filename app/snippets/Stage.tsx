import type { ReactNode } from 'react';
import { Sentences } from '../Sentences';
import { Code } from './Code';
import { find } from './snippets';
import styles from './Stage.module.css';

interface StageProps {
  headline: ReactNode;
  children: ReactNode;
  /** What's next to the code. */
  side: ReactNode;
}

/** A code editor, with the headline as its first comment. */
export function Stage({ headline, children, side }: StageProps) {
  return (
    <div className={styles.stage}>
      <div className={styles.editor}>
        <div className={styles.main}>
          <div className={styles.headline}>{headline}</div>
          {children}
        </div>
        <div className={styles.side}>{side}</div>
      </div>
    </div>
  );
}

/** The stage as a picture of itself, for the home page: an abbreviation, and what it turns into. */
export function Picture() {
  return (
    <Stage headline={<p>{HEADLINE}</p>} side={<Code snippet={find('rtfc')!} values={{ 1: 'Card' }} />}>
      <p className={styles.line}>
        rtfc <kbd>Tab</kbd>
      </p>
    </Stage>
  );
}

export const HEADLINE = <Sentences>{['Type a few letters.', 'Press Tab.']}</Sentences>;
