import type { Metadata } from 'next';
import { Fact, Facts } from '../Facts';
import { SITE_NAME } from '../site';
import { Start } from '../Start';
import { STORE } from './links';
import { Show } from './Show';

const TITLE = 'Visitor Mode for LinkedIn: see what visitors see';
const DESCRIPTION =
  'A free Chrome extension that shows your own LinkedIn profile the way visitors see it, without your edit buttons and private cards.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/visitor-mode' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/visitor-mode', siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
};

export default function VisitorMode() {
  return (
    <main>
      <Show>
        <Start href={STORE} label="Add to Chrome">
          See your own LinkedIn profile the way visitors do, without your edit buttons and private cards.
        </Start>
      </Show>

      <section>
        <h2 className="visually-hidden">Good to know</h2>
        <Facts>
          <Fact title="It’s your real page">
            Not a copy that looks like it: LinkedIn opens your profile once more, and the extension hides what only you see. Turn it
            off, and you’re back on your own version.
          </Fact>
          <Fact title="You can’t change a thing">
            Visitor view is read only, so nothing gets edited or sent by accident. What shows more of your profile still works, like
            Show all and Contact info.
          </Fact>
          <Fact title="Light, dark, any size">
            Check your photo and cover in both themes, at common computer, tablet and phone sizes, or one of your own.
          </Fact>
          <Fact title="It stays with you">
            There’s no account, and nothing is collected. The extension remembers which profile is yours and the last size, in Chrome
            on your computer.
          </Fact>
          <Fact title="LinkedIn has to be in English">
            The extension finds your buttons and private cards by their English names. It isn’t made by LinkedIn, or affiliated with
            it.
          </Fact>
        </Facts>
      </section>
    </main>
  );
}
