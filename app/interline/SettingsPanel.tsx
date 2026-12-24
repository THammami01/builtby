import { ArrowUp, ChevronDown, X } from 'lucide-react';
import { useId, useRef, type Dispatch, type SetStateAction } from 'react';
import { AddLanguage } from './AddLanguage';
import {
  addLanguage,
  INITIAL,
  language,
  LANGUAGES,
  MIN_LANGUAGES,
  placeLanguage,
  POSITIONS,
  removeLanguage,
  type Direction,
  type Position,
  type Prefix,
  type Settings,
  type Stream,
} from './captions';
import styles from './SettingsPanel.module.css';

interface SettingsPanelProps {
  settings: Settings;
  onChange: Dispatch<SetStateAction<Settings>>;
}

/** Interline's main features, as the settings they are: each one changes the headline. */
export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  const { languages, prefix, stream, position, direction } = settings;
  const list = useRef<HTMLOListElement>(null);

  function remove(code: string, index: number) {
    onChange((now) => removeLanguage(now, code));
    // The button that was pressed may go too, so the keyboard carries on from the language before it.
    list.current?.querySelectorAll('select')[Math.max(0, index - 1)]?.focus();
  }

  return (
    <section className={styles.panel} id="settings" aria-labelledby="settings-title">
      <a className={styles.head} href="#settings">
        <h2 id="settings-title">Try it on the headline</h2>
        <ArrowUp size={20} aria-hidden="true" />
      </a>

      <div className={styles.setting}>
        <h3>Languages</h3>
        <p>Up to five, in your order. YouTube translates the captions into each one.</p>
        <ol className={styles.languages} ref={list}>
          {languages.map((code, index) => (
            <li key={index}>
              <span aria-hidden="true">{index + 1}</span>
              <span className={styles.select}>
                <select
                  value={code}
                  aria-label={`Language ${index + 1}`}
                  onChange={(event) => {
                    const chosen = event.target.value;
                    onChange((now) => placeLanguage(now, chosen, index));
                  }}
                >
                  {LANGUAGES.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.name}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
              {languages.length > MIN_LANGUAGES && (
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Remove ${language(code).name}`}
                  onClick={() => remove(code, index)}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ol>
        <AddLanguage className={styles.add} count={languages.length} onAdd={() => onChange(addLanguage)} />
      </div>

      <Choices<Prefix>
        label="Line prefix"
        note="Start each line with its language, a dash or nothing."
        value={prefix}
        onChange={(value) => onChange((now) => ({ ...now, prefix: value }))}
        options={[
          { value: 'tag', label: `[${language(languages[0]!).tag}]`, name: `[${language(languages[0]!).tag}], the language` },
          { value: 'dash', label: '-', name: 'Dash' },
          { value: 'none', label: 'None' },
        ]}
      />

      <Choices<Stream>
        label="Stream words"
        note="Auto-generated captions come word by word as they’re spoken, or show whole and light up."
        value={stream}
        onChange={(value) => onChange((now) => ({ ...now, stream: value }))}
        options={[
          { value: 'off', label: 'Off' },
          { value: 'appear', label: 'Appear' },
          { value: 'fill', label: 'Fill' },
          { value: 'word', label: 'Word' },
        ]}
      />

      <Choices<Position>
        label="Caption position"
        note="Any corner, or centred at the top or bottom."
        value={position}
        onChange={(value) => onChange((now) => ({ ...now, position: value }))}
        className={styles.frame}
        options={POSITIONS.map((value) => ({ value, name: POSITION_NAMES[value] }))}
      />

      <Choices<Direction>
        label="Text direction"
        note="Every line left to right, or right to left."
        value={direction}
        onChange={(value) => onChange((now) => ({ ...now, direction: value }))}
        options={[
          { value: 'default', label: 'Default' },
          { value: 'ltr', label: 'LTR', name: 'LTR, left to right' },
          { value: 'rtl', label: 'RTL', name: 'RTL, right to left' },
        ]}
      />

      <button type="button" className={styles.reset} disabled={settings === INITIAL} onClick={() => onChange(INITIAL)}>
        Reset
      </button>
    </section>
  );
}

const POSITION_NAMES: Record<Position, string> = {
  'top-left': 'Top left',
  'top-center': 'Top centre',
  'top-right': 'Top right',
  'bottom-left': 'Bottom left',
  'bottom-center': 'Bottom centre',
  'bottom-right': 'Bottom right',
};

interface ChoicesProps<T extends string> {
  label: string;
  note: string;
  value: T;
  onChange: (value: T) => void;
  /** `name` says what an option is where its label can't by itself. */
  options: { value: T; label?: string; name?: string }[];
  className?: string;
}

/** A setting with a few options, one of them chosen. */
function Choices<T extends string>({ label, note, value, onChange, options, className = styles.choices }: ChoicesProps<T>) {
  const id = useId();
  return (
    <div className={styles.setting}>
      <h3 id={id}>{label}</h3>
      <p id={`${id}-note`}>{note}</p>
      <div className={className} role="radiogroup" aria-labelledby={id} aria-describedby={`${id}-note`}>
        {options.map((option) => (
          <label key={option.value} data-value={option.value} title={option.name}>
            <input
              type="radio"
              name={id}
              checked={option.value === value}
              aria-label={option.name}
              onChange={() => onChange(option.value)}
            />
            {option.label && <span>{option.label}</span>}
          </label>
        ))}
      </div>
    </div>
  );
}
