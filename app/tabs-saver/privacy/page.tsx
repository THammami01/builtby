import type { Metadata } from 'next';
import { Policy } from '../../Policy';

export const metadata: Metadata = {
  title: 'Chrome Tabs Saver privacy policy',
  description: 'What Chrome Tabs Saver keeps in your browser, and who handles what when you use it or visit its website.',
  alternates: { canonical: '/tabs-saver/privacy' },
};

/** The policy itself is in policy.md. The Chrome Web Store listing links here. */
export default function Privacy() {
  return <Policy app="tabs-saver" />;
}
