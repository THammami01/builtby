import type { Metadata } from 'next';
import { Fact, Facts } from '../Facts';
import { SITE_NAME } from '../site';
import { Start } from '../Start';
import { STORE } from './links';
import { Show } from './Show';

const TITLE = 'YouTube Ad Blocker: retired';
const DESCRIPTION =
  'A Chrome extension that skipped YouTube’s video ads, hid the banners and counted the minutes saved. It passed 10,000 users, and no longer works.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ad-blocker' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/ad-blocker', siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
};

export default function AdBlocker() {
  return (
    <main>
      <Show>
        <Start href={STORE} label="Chrome Web Store">
          YouTube Ad Blocker passed 10,000 users. It no longer works, and isn’t being updated.
        </Start>
      </Show>

      <section>
        <h2 className="visually-hidden">What it did</h2>
        <Facts>
          <Fact title="It skipped video ads">It moved each ad to its last second, then pressed YouTube’s skip button.</Fact>
          <Fact title="It hid the rest">
            Banners on the home page, over the video and next to it. Some only turned up through a VPN, in other countries.
          </Fact>
          <Fact title="It kept count">
            Ads skipped and minutes saved, by day, week and month. The numbers never left your browser.
          </Fact>
          <Fact title="It was built in 2022">
            With <a href="https://github.com/TahaBoulehmi">Taha Boulehmi</a>, who wrote the first lines that skipped an ad.
          </Fact>
        </Facts>
      </section>
    </main>
  );
}
