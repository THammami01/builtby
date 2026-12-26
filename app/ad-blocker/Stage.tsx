import type { ReactNode } from 'react';
import { Sentences } from '../Sentences';
import styles from './Stage.module.css';

interface StageProps {
  /** Whether the ads are being blocked. */
  blocking?: boolean;
  /** How many video ads were skipped so far: the bar runs again for each. */
  skipped?: number;
  headline: ReactNode;
  /** The extension's popup. */
  children?: ReactNode;
}

/** A video page in blocks, with its ads in red: one before the video, one next to it. */
export function Stage({ blocking = false, skipped = 0, headline, children }: StageProps) {
  return (
    <div className={styles.stage} data-blocking={blocking}>
      <div className={styles.page}>
        <div className={styles.player}>
          {headline}
          <span className={styles.ad} aria-hidden="true">
            Ad
          </span>
          <span key={skipped} className={styles.progress} data-again={skipped > 0} aria-hidden="true" />
        </div>
        <div className={styles.side} aria-hidden="true">
          <div className={styles.banner}>
            <span>Ad</span>
          </div>
          <div className={styles.next} />
          <div className={styles.next} />
          <div className={styles.next} />
          <div className={styles.next} />
        </div>
        {children}
      </div>
    </div>
  );
}

export const HEADLINE = <Sentences>{['It skipped YouTube’s ads.', 'Then YouTube changed.']}</Sentences>;
