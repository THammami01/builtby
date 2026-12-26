import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { mono, roboto, robotoCyrillic, robotoExtended, robotoVietnamese } from './fonts';
import './globals.css';
import { SITE, SITE_NAME } from './site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: SITE_NAME,
  description: 
    'The home of the apps Tarek Hammami builds: Interline, for YouTube captions in several languages at once, Chrome Tabs Saver and more.',
  alternates: { canonical: '/' },
  openGraph: { siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

const fonts = [mono, roboto, robotoExtended, robotoCyrillic, robotoVietnamese].map((font) => font.variable).join(' ');

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={fonts} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
