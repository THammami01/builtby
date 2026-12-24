import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>
          There’s no page at this address. Try the <Link href="/">home page</Link> or <Link href="/interline">Interline</Link>.
        </h1>
      </main>
    </div>
  );
}
