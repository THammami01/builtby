'use client';

import { language } from './captions';
import { useDemo } from './demo';
import { STORE } from './links';
import styles from './Tile.module.css';

/** Interline's icon as large as the window: a blue tile with a line and, fainter, its translation. */
export function Tile() {
  const { languages } = useDemo().settings;
  const { code, install } = language(languages.find((code) => code !== 'en') ?? 'de');

  return (
    <section className={styles.tile}>
      <a href={STORE}>
        <span>Add to Chrome</span>
        <span lang={code} aria-hidden="true">
          {install}
        </span>
      </a>
    </section>
  );
}
