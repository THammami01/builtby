import styles from './Code.module.css';
import { parse, type Snippet } from './snippets';

interface CodeProps {
  snippet: Snippet;
  /** What's in each gap, by its number. */
  values: Readonly<Record<number, string>>;
  /** Without it, the gaps can't be typed in. */
  onType?: (gap: number, value: string) => void;
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A snippet in the editor. The keyboard goes through its gaps with Tab by itself: they're fields, in order. */
export function Code({ snippet, values, onType }: CodeProps) {
  return (
    <ol className={styles.code}>
      {parse(snippet).map((parts, line) => (
        <li key={line}>
          {parts.map(({ kind, text, gap }, index) => {
            if (!gap) {
              return (
                <span key={index} data-kind={kind}>
                  {text}
                </span>
              );
            }
            const value = values[gap.number] ?? '';
            return gap.first && onType ? (
              <input
                key={index}
                data-kind={kind}
                style={{ width: `${Math.max(1, value.length)}ch` }}
                value={value}
                maxLength={32}
                aria-label={`Gap ${gap.number}`}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                autoFocus={gap.number === 1}
                onChange={(event) => onType(gap.number, event.target.value)}
              />
            ) : (
              <span key={index} data-kind={kind} data-gap={value === '' || undefined}>
                {gap.capital ? capital(value) : value}
              </span>
            );
          })}
        </li>
      ))}
    </ol>
  );
}
