import type { MetadataRoute } from 'next';
import { SITE } from './site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/interline',
    '/interline/support',
    '/interline/privacy',
    '/tabs-saver',
    '/tabs-saver/support',
    '/tabs-saver/privacy',
    '/ad-blocker',
    '/snippets',
  ].map((path) => ({ url: `${SITE}${path}` }));
}
