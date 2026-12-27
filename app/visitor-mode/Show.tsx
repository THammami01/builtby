'use client';

import { useState, ViewTransition, type ReactNode } from 'react';
import { FirstScreen } from '../FirstScreen';
import { HEADLINE, Stage } from './Stage';
import { hint, INITIAL } from './view';

/** The first screen, with `children` in the bar under the profile. */
export function Show({ children }: { children: ReactNode }) {
  const [view, setView] = useState(INITIAL);

  return (
    <FirstScreen
      stage={
        <ViewTransition name="visitor-mode" share="window" default="none">
          <Stage view={view} onChange={setView} headline={<h1>{HEADLINE}</h1>} />
        </ViewTransition>
      }
      hint={hint(view)}
    >
      {children}
    </FirstScreen>
  );
}
