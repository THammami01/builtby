export interface Snippet {
  prefix: string;
  name: string;
  /** As in the extension: $1 is the first gap, and once more wherever it repeats. ^1 is that with a capital. */
  body: readonly string[];
}

/** All of the extension's snippets, from its snippets-ts.json. */
export const SNIPPETS: readonly Snippet[] = [
  {
    prefix: 'rtfc',
    name: 'Functional component',
    body: [
      "import type { FC } from 'react';",
      '',
      'interface $1Props {$2}',
      '',
      'const $1: FC<$1Props> = ($3) => {',
      '  return ($4);',
      '}',
      '',
      'export default $1;',
    ],
  },
  { prefix: 'rtus', name: 'useState hook', body: ['const [$1, set^1] = useState($2);'] },
  { prefix: 'rtue', name: 'useEffect hook', body: ['useEffect(() => {', '  $1', '}, [$2]);'] },
  { prefix: 'rtif', name: 'Import from', body: ["import $1 from '$2';"] },
  { prefix: 'rtipf', name: 'Import props from', body: ["import { $1 } from '$2';"] },
  { prefix: 'rtxc', name: 'Export const', body: ['export const $1 = $2;'] },
  { prefix: 'rtxd', name: 'Export default', body: ['export default $1;'] },
  { prefix: 'rtxaf', name: 'Export all from', body: ["export * from '$1';"] },
  { prefix: 'rtxdf', name: 'Export default from', body: ["export { default } from '$1';"] },
  { prefix: 'rtxdaf', name: 'Export default as from', body: ["export { default as $1 } from '$2';"] },
];

export const find = (typed: string) => SNIPPETS.find(({ prefix }) => prefix === typed.trim().toLowerCase());

/** What a part of a line is, for its colour. */
export type Kind = 'text' | 'word' | 'keyword' | 'type' | 'call' | 'name' | 'string';

export interface Part {
  kind: Kind;
  text: string;
  /** For a gap: which one, whether it's where that one is typed, and whether it gets a capital. */
  gap?: { number: number; first: boolean; capital: boolean };
}

const PART = /[$^]\d|'|\b(?:import|from|export|default|return|as|type)\b|\b(?:const|interface)\b|=>|FC|Props|useState|useEffect|set|[^$^'\w]+|\w+/g;

/** The snippet's lines, in parts. */
export function parse({ body }: Snippet): Part[][] {
  const seen = new Set<number>();
  return body.map((line) => {
    let quoted = false;
    return [...line.matchAll(PART)].map(({ 0: text, index }): Part => {
      if (/^[$^]\d$/.test(text)) {
        const number = Number(text[1]);
        const first = !seen.has(number);
        seen.add(number);
        const kind = quoted ? 'string' : line.startsWith('Props', index + 2) ? 'type' : 'name';
        return { kind, text: '', gap: { number, first, capital: text[0] === '^' } };
      }
      if (text === "'") {
        quoted = !quoted;
        return { kind: 'string', text };
      }
      return { kind: quoted ? 'string' : kindOf(text), text };
    });
  });
}

function kindOf(text: string): Kind {
  if (/^(import|from|export|default|return|as|type)$/.test(text)) return 'word';
  if (/^(const|interface|=>)$/.test(text)) return 'keyword';
  if (/^(FC|Props)$/.test(text)) return 'type';
  if (/^use/.test(text)) return 'call';
  return text === 'set' ? 'name' : 'text';
}

/** What to try next. */
export function hint(open: Snippet | null, typed: string, name: string): string {
  if (!open) return find(typed) ? 'Try it: press Tab.' : 'They all start with rt. Type one, or pick it from the list.';
  if (open.prefix === 'rtfc') {
    return name ? 'The name goes everywhere it’s needed. Tab takes you to the next gap.' : 'That’s a component. Now type its name.';
  }
  if (open.prefix === 'rtus') return name ? 'The setter is named after it.' : 'Now type a name, like count.';
  return 'Type in the gap. If there are more, Tab takes you to the next.';
}
