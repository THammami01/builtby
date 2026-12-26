'use client';

import { X } from 'lucide-react';
import { useReducer, type Dispatch, type ReactNode } from 'react';
import { Sentences } from '../Sentences';
import { Popup } from './Popup';
import styles from './Stage.module.css';
import { change, INITIAL, isNew, type Action, type Windows } from './windows';

interface StageProps {
  windows: Windows;
  act: Dispatch<Action>;
  headline: ReactNode;
}

/** A browser window with the extension open in it. Both work as the real ones do. */
export function Stage({ windows, act, headline }: StageProps) {
  return (
    <div className={styles.stage}>
      <div className={styles.headline}>{headline}</div>
      <div className={styles.window}>
        <div className={styles.strip}>
          <ul key={windows.shown} aria-label="Open tabs">
            {windows.tabs.map((tab) => (
              <li key={tab}>{tab}</li>
            ))}
          </ul>
          <button type="button" aria-label="Close the window" aria-disabled={isNew(windows)} onClick={() => act({ type: 'close' })}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.toolbar} aria-hidden="true">
          <span className={styles.address} />
          <img src="/tabs-saver/icon.png" width="20" height="20" alt="" />
        </div>
        <Popup saved={windows.saved} act={act} />
      </div>
    </div>
  );
}

/** The stage as a picture of itself, for the home page: there, all of it is the link to the app's page. */
export function Picture() {
  const [windows, act] = useReducer(change, INITIAL);
  return (
    <div className={styles.picture} inert>
      <Stage windows={windows} act={act} headline={<p>{HEADLINE}</p>} />
    </div>
  );
}

export const HEADLINE = <Sentences>{['Close the window.', 'Keep the tabs.']}</Sentences>;
