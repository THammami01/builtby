'use client';

import { ViewTransition, type ReactNode } from 'react';
import { addLanguage } from './captions';
import { useDemo } from './demo';
import { SettingsPanel } from './SettingsPanel';
import styles from './Show.module.css';
import { Stage } from './Stage';

/**
 * The first screen: the video, with `children` in the bar under it. The settings slide up over the video as you scroll,
 * and it stays in place behind them until the last one.
 */
export function Show({ children }: { children: ReactNode }) {
  const { settings, change } = useDemo();

  return (
    <div className={styles.show}>
      <div className={styles.screen}>
        <div className={styles.video}>
          <ViewTransition name="interline" share="window" default="none">
            <Stage settings={settings} onAddLanguage={() => change(addLanguage)} />
          </ViewTransition>
        </div>
        <div className={styles.bar}>{children}</div>
      </div>
      <div className={styles.panel}>
        <SettingsPanel settings={settings} onChange={change} />
      </div>
    </div>
  );
}
