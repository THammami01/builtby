import type { Metadata } from 'next';
import Link from 'next/link';
import { Fact } from '../../Facts';
import { Support } from '../../Support';
import { SUPPORT } from '../links';

export const metadata: Metadata = {
  title: 'Chrome Tabs Saver support',
  description: 'How to get help with Chrome Tabs Saver, and answers about saving, restoring and deleting windows.',
  alternates: { canonical: '/tabs-saver/support' },
};

export default function TabsSaverSupport() {
  return (
    <Support href={SUPPORT} ask="Say what you did, and what you see.">
      <Fact title="SAVE does nothing">The window needs a name first. Type one next to the button, then press SAVE.</Fact>
      <Fact title="A window isn’t in the list">
        Only windows you saved are there: closing one doesn’t save it. For one you just closed, try Chrome’s own history.
      </Fact>
      <Fact title="New tabs are missing">
        A saved window stays as it was when you pressed SAVE. To keep later changes, save it again and delete the old one.
      </Fact>
      <Fact title="Moving to another computer">
        Saved windows stay in the Chrome you saved them in: they don’t sync, and removing the extension deletes them. More in
        the <Link href="/tabs-saver/privacy">privacy policy</Link>.
      </Fact>
    </Support>
  );
}
