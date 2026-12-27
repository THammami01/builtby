import { ChevronDown, ChevronUp, Lock } from 'lucide-react';
import type { Ref } from 'react';
import styles from './Bar.module.css';
import icon from './icon.png';
import { isPhone, nameOf, SIZES, sizeOf } from './sizes';
import type { Theme, View } from './view';

const FULL = 'Full window';
/** Word for word the extension's. */
const PHONE_NOTE =
  "This is LinkedIn's website at phone size. Most people use the LinkedIn app on their phone, which looks and works differently.";
const THEMES: Record<Theme, string> = { light: 'Light', dark: 'Dark' };

interface BarProps {
  view: View;
  onChange: (view: View) => void;
  /** How large the page is drawn: 1, or less if there's no room for all of it. */
  scale: number;
  onCollapse: () => void;
  onTurnOff: () => void;
  /** The button to collapse it, for the keyboard to go back to. */
  collapse: Ref<HTMLButtonElement>;
}

/** The extension's bar over the page, in its own colours and measures. */
export function Bar({ view, onChange, scale, onCollapse, onTurnOff, collapse }: BarProps) {
  const { theme, size } = view;

  return (
    <div className={styles.bar} role="group" aria-label="Visitor view">
      <div className={styles.brand}>
        <img src={icon.src} width="34" height="34" alt="" />
        <p>
          <strong>Visitor Mode for LinkedIn</strong>
          <Lock size={12} aria-hidden="true" /> Read only. Buttons are disabled.
        </p>
      </div>
      <div className={styles.size}>
        {scale < 0.995 && <span title="Shrunk to fit your window">{Math.round(scale * 100)}%</span>}
        <div className={styles.menu}>
          <select
            aria-label="Screen size"
            value={size ? nameOf(size) : FULL}
            onChange={(event) => onChange({ ...view, size: sizeOf(event.target.value) })}
          >
            <option>{FULL}</option>
            {Object.entries(SIZES).map(([kind, sizes]) => (
              <optgroup key={kind} label={kind}>
                {sizes.map(nameOf).map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </div>
      </div>
      <div className={styles.themes} role="group" aria-label="Theme">
        {Object.entries(THEMES).map(([value, name]) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === theme}
            onClick={() => onChange({ ...view, theme: value as Theme })}
          >
            {name}
          </button>
        ))}
      </div>
      <div className={styles.ends}>
        <button ref={collapse} type="button" className={styles.collapse} onClick={onCollapse}>
          Collapse
          <ChevronUp size={16} aria-hidden="true" />
        </button>
        <button type="button" className={styles.off} onClick={onTurnOff}>
          Turn off
        </button>
      </div>
      <p className={styles.note} role="status">
        {isPhone(size) && PHONE_NOTE}
      </p>
    </div>
  );
}
