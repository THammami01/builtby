import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { marked } from 'marked';
import styles from './Policy.module.css';

/** An app's privacy policy, from the policy.md in its privacy folder. */
export async function Policy({ app }: { app: string }) {
  const policy = await readFile(join(process.cwd(), 'app', app, 'privacy/policy.md'), 'utf8');
  const html = (await marked.parse(policy))
    // Each section gets an address, like /interline/privacy#your-rights.
    .replace(/<h2>(.+?)<\/h2>/g, (_, title: string) => `<h2 id="${title.toLowerCase().replace(/\W+/g, '-')}">${title}</h2>`)
    // The table is wider than a phone, so it scrolls by itself.
    .replace('<table>', '<div class="table" role="region" aria-label="What we collect" tabindex="0"><table>')
    .replace('</table>', '</table></div>');

  return <main className={styles.policy} dangerouslySetInnerHTML={{ __html: html }} />;
}
