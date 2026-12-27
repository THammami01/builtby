import type { Metadata } from 'next';
import { Policy } from '../../Policy';

export const metadata: Metadata = {
  title: 'Visitor Mode for LinkedIn privacy policy',
  description: 'What Visitor Mode for LinkedIn keeps in your browser, and who handles what when you use it or visit its website.',
  alternates: { canonical: '/visitor-mode/privacy' },
};

/** The policy itself is in policy.md. The Chrome Web Store listing links here. */
export default function Privacy() {
  return <Policy app="visitor-mode" />;
}
