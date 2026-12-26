import type { Metadata } from 'next';
import { Policy } from '../../Policy';

export const metadata: Metadata = {
  title: 'Interline privacy policy',
  description: 'What data Interline handles, why, and who else handles it.',
  alternates: { canonical: '/interline/privacy' },
};

/**
 * The policy itself is in policy.md. PRIVACY.md in Interline's repository has the same text until this page is live; from
 * then on it should only link here, so there's one policy.
 */
export default function Privacy() {
  return <Policy app="interline" />;
}
