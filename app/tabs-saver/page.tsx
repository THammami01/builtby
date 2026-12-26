import type { Metadata } from 'next';
import { Fact, Facts } from '../Facts';
import { EMAIL, SITE_NAME } from '../site';
import { Start } from '../Start';
import { STORE } from './links';
import { Show } from './Show';

const TITLE = 'Chrome Tabs Saver: close the window, keep the tabs';
const DESCRIPTION = 'A free Chrome extension that saves a window’s tabs under a name, and opens them all again whenever you want.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/tabs-saver' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/tabs-saver', siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
};

export default function TabsSaver() {
  return (
    <main>
      <Show>
        <Start href={STORE} label="Add to Chrome">
          Free. Save a window’s tabs under a name, and open them all again whenever you want.
        </Start>
      </Show>

      <section>
        <h2 className="visually-hidden">Good to know</h2>
        <Facts>
          <Fact title="You choose what to keep">It saves a window when you press SAVE, not by itself. So save first, then close.</Fact>
          <Fact title="It opens a new window">Restoring leaves the window you’re in as it is.</Fact>
          <Fact title="It stays with you">
            Your saved windows are kept in Chrome on your computer. There’s no account, and removing the extension deletes them.
          </Fact>
          <Fact title="It’s open source">
            Under the MIT licence. Questions and ideas are welcome at <a href={`mailto:${EMAIL}?subject=Chrome%20Tabs%20Saver`}>{EMAIL}</a>.
          </Fact>
        </Facts>
      </section>
    </main>
  );
}
