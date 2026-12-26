import type { Metadata } from 'next';
import { Fact, Facts } from '../Facts';
import { SITE_NAME } from '../site';
import { Start } from '../Start';
import { STORE } from './links';
import { Show } from './Show';

const TITLE = 'React TS Code Snippets: type a few letters, press Tab';
const DESCRIPTION =
  'A free VS Code extension that turns short abbreviations into React and TypeScript code, like rtfc for a component or rtus for useState.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/snippets' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/snippets', siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
};

export default function Snippets() {
  return (
    <main>
      <Show>
        <Start href={STORE} label="Add to VS Code">
          React TS Code Snippets is free, and has been installed more than 2,600 times.
        </Start>
      </Show>

      <section>
        <h2 className="visually-hidden">Good to know</h2>
        <Facts>
          <Fact title="Easy to remember">
            They all start with rt, for React TS. The rest is initials: fc for a functional component, us for useState.
          </Fact>
          <Fact title="You name things once">
            A component’s name goes into its props, its type and its export. A state’s name goes into its setter.
          </Fact>
          <Fact title="It turns class into className">
            Paste some HTML, then run “React: class to className” on the selection or the whole file.
          </Fact>
          <Fact title="It’s open source">Under the MIT licence. It works in .ts and .tsx files.</Fact>
        </Facts>
      </section>
    </main>
  );
}
