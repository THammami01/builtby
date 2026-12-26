import type { Metadata } from 'next';
import Link from 'next/link';
import { Fact, Facts } from '../../Facts';
import { EMAIL } from '../../site';
import { SUPPORT } from '../links';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Interline support',
  description: 'How to get help with Interline, and answers for when the captions, the sign-in code or the words don’t show up.',
  alternates: { canonical: '/interline/support' },
};

export default function Support() {
  const [name, domain] = EMAIL.split('@');

  return (
    <main className={styles.support}>
      <div className={styles.write}>
        <h1>
          Stuck? Write to{' '}
          <a href={SUPPORT}>
            {name}@<wbr />
            {domain}
          </a>
        </h1>
        <p>Say which video it is, and what you see.</p>
      </div>

      <h2 className="visually-hidden">Short answers</h2>
      <Facts>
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
      </Facts>
    </main>
  );
}
