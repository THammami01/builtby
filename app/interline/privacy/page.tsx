import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { marked } from 'marked';
import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Interline privacy policy',
  description: 'What data Interline handles, why, and who else handles it.',
  alternates: { canonical: '/interline/privacy' },
};

/**
 * The policy itself is in policy.md. PRIVACY.md in Interline's repository has the same text until this page is live; from
 * then on it should only link here, so there's one policy.
 */
export default async function Privacy() {
  const policy = await readFile(join(process.cwd(), 'app/interline/privacy/policy.md'), 'utf8');
  const html = (await marked.parse(policy))
    // Each section gets an address, like /interline/privacy#your-rights.
    .replace(/<h2>(.+?)<\/h2>/g, (_, title: string) => `<h2 id="${title.toLowerCase().replace(/\W+/g, '-')}">${title}</h2>`)
    // The table is wider than a phone, so it scrolls by itself.
    .replace('<table>', '<div class="table" role="region" aria-label="What we collect" tabindex="0"><table>')
    .replace('</table>', '</table></div>');

  return <main className={styles.policy} dangerouslySetInnerHTML={{ __html: html }} />;
}
