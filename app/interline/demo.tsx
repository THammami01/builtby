'use client';

import { createContext, use, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { INITIAL, type Settings } from './captions';

interface Demo {
  settings: Settings;
  /** Takes what to do to the settings, so that quick changes add up instead of undoing each other. */
  change: Dispatch<SetStateAction<Settings>>;
}

const DemoContext = createContext<Demo | null>(null);

/** Keeps the settings the visitor tries out, for everything on the page that shows them. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [settings, change] = useState(INITIAL);
  return <DemoContext value={{ settings, change }}>{children}</DemoContext>;
}

export function useDemo(): Demo {
  const demo = use(DemoContext);
  if (!demo) throw new Error('useDemo needs a DemoProvider around it');
  return demo;
}
