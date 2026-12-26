'use client';

import { useReducer, ViewTransition, type ReactNode } from 'react';
import { FirstScreen } from '../FirstScreen';
import { HEADLINE, Stage } from './Stage';
import { change, hint, INITIAL } from './windows';

/** The first screen, with `children` in the bar under the browser window. */
export function Show({ children }: { children: ReactNode }) {
  const [windows, act] = useReducer(change, INITIAL);

  return (
    <FirstScreen
      stage={
        <ViewTransition name="tabs-saver" share="window" default="none">
          <Stage windows={windows} act={act} headline={<h1>{HEADLINE}</h1>} />
        </ViewTransition>
      }
      hint={hint(windows)}
    >
      {children}
    </FirstScreen>
  );
}
