'use client';

import { useRef, useState, ViewTransition, type ReactNode } from 'react';
import { FirstScreen } from '../FirstScreen';
import { Code } from './Code';
import { find, hint, SNIPPETS, type Snippet } from './snippets';
import { HEADLINE, Stage } from './Stage';
import styles from './Stage.module.css';

/** The first screen, with `children` in the bar under the editor. */
export function Show({ children }: { children: ReactNode }) {
  const [typed, setTyped] = useState('rtfc');
  /** The snippet that's in the editor, or null while its abbreviation is being typed. */
  const [open, setOpen] = useState<Snippet | null>(null);
  const [values, setValues] = useState<Record<number, string>>({});
  /** Counts the snippets put in, so that picking the same one again starts it over. */
  const [turn, setTurn] = useState(0);
  const cleared = useRef(false);
  const match = find(typed);

  function insert(snippet: Snippet) {
    setOpen(snippet);
    setTyped(snippet.prefix);
    setValues({});
    setTurn(turn + 1);
  }

  function clear() {
    cleared.current = true;
    setOpen(null);
    setTyped('');
  }

  return (
    <FirstScreen
      stage={
        <ViewTransition name="snippets" share="window" default="none">
          <Stage
            headline={<h1>{HEADLINE}</h1>}
            side={
              <ul className={styles.list} aria-label="All the abbreviations">
                {SNIPPETS.map((snippet) => (
                  <li key={snippet.prefix}>
                    <button type="button" aria-current={snippet === (open ?? match) || undefined} onClick={() => insert(snippet)}>
                      <strong>{snippet.prefix}</strong> {snippet.name}
                    </button>
                  </li>
                ))}
              </ul>
            }
          >
            {open ? (
              <div className={styles.result}>
                <Code
                  key={turn}
                  snippet={open}
                  values={values}
                  onType={(gap, value) => setValues((now) => ({ ...now, [gap]: value }))}
                />
                <button type="button" className={styles.key} onClick={clear}>
                  Clear
                </button>
              </div>
            ) : (
              <form
                className={styles.line}
                onSubmit={(event) => {
                  event.preventDefault();
                  if (match) insert(match);
                }}
              >
                <input
                  value={typed}
                  maxLength={12}
                  aria-label="Abbreviation"
                  placeholder="rt"
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  autoFocus={cleared.current}
                  onChange={(event) => setTyped(event.target.value)}
                  onKeyDown={(event) => {
                    // Anything that isn't an abbreviation leaves Tab alone, so the keyboard is never stuck here.
                    if (event.key !== 'Tab' || event.shiftKey || !match) return;
                    event.preventDefault();
                    insert(match);
                  }}
                />
                <button className={styles.key} aria-disabled={!match}>
                  Tab
                </button>
              </form>
            )}
          </Stage>
        </ViewTransition>
      }
      hint={hint(open, typed, values[1] ?? '')}
    >
      {children}
    </FirstScreen>
  );
}
