import type { MetadataRoute } from 'next';
import { SITE } from './site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/interline',
    '/interline/support',
    '/interline/privacy',
    '/visitor-mode',
    '/visitor-mode/support',
    '/visitor-mode/privacy',
    '/tabs-saver',
    '/tabs-saver/support',
    '/tabs-saver/privacy',
    '/ad-blocker',
    '/snippets',
  ].map((path) => ({ url: `${SITE}${path}` }));
}
