import type { Metadata } from 'next';
import Link from 'next/link';
import { Fact } from '../../Facts';
import { Support } from '../../Support';
import { SUPPORT } from '../links';

export const metadata: Metadata = {
  title: 'Interline support',
  description: 'How to get help with Interline, and answers for when the captions, the sign-in code or the words don’t show up.',
  alternates: { canonical: '/interline/support' },
};

export default function InterlineSupport() {
  return (
    <Support href={SUPPORT} ask="Say which video it is, and what you see.">
      <Fact title="The captions don’t show">
        Sign in, check that Interline is on, then turn on captions (CC) in the video. If YouTube was already open when you
        added Interline, reload the page.
      </Fact>
      <Fact title="The code doesn’t arrive">
        Look in your spam folder, or ask for another after a minute. Each code works once, for 10 minutes. Temporary email
        addresses can’t sign up.
      </Fact>
      <Fact title="The words don’t light up">
        Only auto-generated captions can do that: the others don’t say when each word is spoken.
      </Fact>
      <Fact title="Deleting your account">
        Removing Interline from Chrome deletes what it saved there. For the account itself, see{' '}
        <Link href="/interline/privacy#your-rights">your rights</Link>.
      </Fact>
    </Support>
  );
}
