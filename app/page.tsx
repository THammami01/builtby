import Link from 'next/link';
import { ViewTransition } from 'react';
import { HEADLINE, Stage as AdBlocker } from './ad-blocker/Stage';
import { Stage as Interline } from './interline/Stage';
import styles from './page.module.css';
import { EMAIL, MAKER_SITE, SITE_NAME } from './site';
import { Picture as Snippets } from './snippets/Stage';
import { Picture as TabsSaver } from './tabs-saver/Stage';
import { Picture as VisitorMode } from './visitor-mode/Stage';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>
          <a href={MAKER_SITE} className={styles.maker}>
            {SITE_NAME}
          </a>
        </h1>
        <ul className={styles.apps}>
          <li>
            <div className={styles.window}>
              <ViewTransition name="interline" share="window" default="none">
                <Interline />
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
          <li>
            <div className={styles.window}>
              <ViewTransition name="visitor-mode" share="window" default="none">
                <VisitorMode />
              </ViewTransition>
            </div>
            <div className={styles.about}>
              <h2>
                <Link href="/visitor-mode">Visitor Mode for LinkedIn</Link>
              </h2>
              <p>Your own profile, as visitors see it.</p>
              <p>Free, for Chrome</p>
            </div>
          </li>
          <li>
            <div className={styles.window}>
              <ViewTransition name="tabs-saver" share="window" default="none">
                <TabsSaver />
              </ViewTransition>
            </div>
            <div className={styles.about}>
              <h2>
                <Link href="/tabs-saver">Chrome Tabs Saver</Link>
              </h2>
              <p>A window’s tabs, saved to open again.</p>
              <p>Free, for Chrome</p>
            </div>
          </li>
          <li>
            <div className={styles.window}>
              <ViewTransition name="ad-blocker" share="window" default="none">
                <AdBlocker headline={<p>{HEADLINE}</p>} />
              </ViewTransition>
            </div>
            <div className={styles.about}>
              <h2>
                <Link href="/ad-blocker">YouTube Ad Blocker</Link>
              </h2>
              <p>Skipped ads and counted the minutes.</p>
              <p>Retired</p>
            </div>
          </li>
          <li>
            <div className={styles.window}>
              <ViewTransition name="snippets" share="window" default="none">
                <Snippets />
              </ViewTransition>
            </div>
            <div className={styles.about}>
              <h2>
                <Link href="/snippets">React TS Code Snippets</Link>
              </h2>
              <p>React and TypeScript from a few letters.</p>
              <p>Free, for VS Code</p>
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
