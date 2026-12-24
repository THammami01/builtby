import Link from 'next/link';
import { ViewTransition } from 'react';
import { Stage } from './interline/Stage';
import styles from './page.module.css';
import { EMAIL, SITE_NAME } from './site';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>{SITE_NAME}</h1>
        <ul className={styles.apps}>
          <li>
            <div className={styles.window}>
              <ViewTransition name="interline" share="window" default="none">
                <Stage />
              </ViewTransition>
            </div>
            <div className={styles.about}>
              <h2>
                <Link href="/interline">Interline</Link>
              </h2>
              <p>YouTube captions in several languages at once.</p>
              <p>Free, for Chrome</p>
            </div>
          </li>
        </ul>
      </main>
      <footer className={styles.footer}>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </footer>
    </div>
  );
}
