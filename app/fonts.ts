import localFont from 'next/font/local';

/** Everything the site says is in JetBrains Mono, as in the extension. */
export const mono = localFont({
  src: '../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  variable: '--font-mono',
  fallback: ['ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
  adjustFontFallback: false,
});

/** Captions are in Roboto, as YouTube draws them. */
export const roboto = localFont({
  src: '../node_modules/@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-roboto',
});

// The rest of Roboto's letters, each file fetched only once a caption needs it.
export const robotoExtended = localFont({
  src: '../node_modules/@fontsource-variable/roboto/files/roboto-latin-ext-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-roboto-extended',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF' }],
});
export const robotoCyrillic = localFont({
  src: '../node_modules/@fontsource-variable/roboto/files/roboto-cyrillic-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-roboto-cyrillic',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }],
});
export const robotoVietnamese = localFont({
  src: '../node_modules/@fontsource-variable/roboto/files/roboto-vietnamese-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-roboto-vietnamese',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'unicode-range', value: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+1EA0-1EF9' },
  ],
});
