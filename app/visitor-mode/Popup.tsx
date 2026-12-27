import type { Ref } from 'react';
import icon from './icon.png';
import styles from './Popup.module.css';

interface PopupProps {
  on: boolean;
  onTurn: (on: boolean) => void;
  /** The switch, for the keyboard to go back to. */
  toggle: Ref<HTMLInputElement>;
}

/** The extension's popup, in its own colours and measures. */
export function Popup({ on, onTurn, toggle }: PopupProps) {
  return (
    <section className={styles.popup} aria-label="Visitor Mode for LinkedIn">
      <p className={styles.head}>
        <img src={icon.src} width="28" height="28" alt="" />
        Visitor Mode for LinkedIn
      </p>
      <label className={styles.switch}>
        <span>
          <strong>Visitor view</strong>
          {on ? 'On. This is what visitors see' : 'Off. This is your own version'}
        </span>
        <input
          ref={toggle}
          type="checkbox"
          role="switch"
          aria-label="Visitor view"
          checked={on}
          onChange={(event) => onTurn(event.target.checked)}
        />
      </label>
    </section>
  );
}
