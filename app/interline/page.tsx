import type { Metadata } from 'next';
import { SITE_NAME } from '../site';
import { DemoProvider } from './demo';
import { Fact, Facts } from './Facts';
import { STORE } from './links';
import styles from './page.module.css';
import { Show } from './Show';
import { Tile } from './Tile';
import { Video } from './Video';

const TITLE = 'Interline: YouTube captions in several languages at once';
const DESCRIPTION =
  'A free Chrome extension that shows YouTube captions in up to five languages, one line per language. Great for practising a language you’re learning.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/interline' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/interline', siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
};

export default function Interline() {
  return (
    <DemoProvider>
      <main>
        {/* The captions on the video say this too, in changing words and languages. */}
        <h1 className="visually-hidden">Interline: YouTube captions in several languages at once</h1>

        <Show>
          <div className={styles.start}>
            <a className={styles.button} href={STORE}>
              Add to Chrome
            </a>
            <p>
              Free, and great for practising a language you’re learning: the original, with yours right under it.
            </p>
          </div>
        </Show>

        <section className={styles.demo}>
          <div>
            <h2>On a real video</h2>
            <p>Ten seconds of German, with English right under it.</p>
          </div>
          <Video />
        </section>

        <section>
          <h2 className="visually-hidden">Good to know</h2>
          <Facts>
            <Fact title="It’s free">
              Sign in with your email address and a code we send to it. There’s no password.
            </Fact>
            <Fact title="It fits in">
              YouTube draws every line in its own caption box, with the caption settings you already use. The language you
              pick in its CC menu can come last.
            </Fact>
            <Fact title="It’s private">
              Your settings stay in your browser, and we don’t see which videos you watch. No ads, analytics or trackers.
            </Fact>
            <Fact title="It speaks your language">
              Interline’s own menus follow your browser’s language, in 21 languages.
            </Fact>
            <Fact title="It turns off">One switch, and YouTube’s own captions are back.</Fact>
          </Facts>
        </section>

        <Tile />
      </main>
    </DemoProvider>
  );
}
