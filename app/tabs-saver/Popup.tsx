import { Check, Pencil, RotateCcw, Trash2 } from 'lucide-react';
import { useRef, useState, type Dispatch } from 'react';
import styles from './Popup.module.css';
import { NAME, type Action, type SavedWindow } from './windows';

/** The extension's popup, in its own colours and measures. */
export function Popup({ saved, act }: { saved: readonly SavedWindow[]; act: Dispatch<Action> }) {
  const [name, setName] = useState(NAME);
  const input = useRef<HTMLInputElement>(null);

  return (
    <section className={styles.popup} aria-label="Chrome Tabs Saver">
      <div className={styles.head}>
        <p>Chrome Tabs Saver</p>
        <img src="/tabs-saver/github.webp" width="66" height="60" alt="" />
      </div>

      <div className={styles.saved}>
        <h2>{saved.length ? 'Saved windows' : 'No saved windows'}</h2>
        <ul>
          {saved.map((window) => (
            <Row
              key={window.id}
              window={window}
              act={act}
              onRemove={() => {
                act({ type: 'remove', id: window.id });
                // The button that was pressed goes too, so the keyboard carries on from here.
                input.current?.focus({ preventScroll: true });
              }}
            />
          ))}
        </ul>
      </div>

      <form
        className={styles.save}
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return input.current?.focus();
          act({ type: 'save', name: name.trim() });
          setName('');
        }}
      >
        <input
          ref={input}
          value={name}
          aria-label="Window name"
          placeholder="Type window name here.."
          autoComplete="off"
          onChange={(event) => setName(event.target.value)}
        />
        <button>SAVE</button>
      </form>
    </section>
  );
}

interface RowProps {
  window: SavedWindow;
  act: Dispatch<Action>;
  onRemove: () => void;
}

/** A saved window. Pressing its name shows its tabs. */
function Row({ window: { id, name, tabs }, act, onRemove }: RowProps) {
  const [open, setOpen] = useState(false);
  /** The new name while it's being typed; null the rest of the time. */
  const [draft, setDraft] = useState<string | null>(null);

  function rename() {
    if (draft === null) return setDraft(name);
    if (!draft.trim()) return;
    act({ type: 'rename', id, name: draft.trim() });
    setDraft(null);
  }

  return (
    <li className={styles.row}>
      <div>
        {draft === null ? (
          <button type="button" className={styles.name} aria-expanded={open} onClick={() => setOpen(!open)}>
            {name}
          </button>
        ) : (
          <input
            className={styles.name}
            value={draft}
            aria-label={`New name for ${name}`}
            autoComplete="off"
            autoFocus
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') rename();
              if (event.key === 'Escape') setDraft(null);
            }}
          />
        )}
        <button type="button" title="Restore" aria-label={`Restore ${name}`} onClick={() => act({ type: 'restore', id })}>
          <RotateCcw size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          title={draft === null ? 'Rename' : 'Save the name'}
          aria-label={draft === null ? `Rename ${name}` : 'Save the name'}
          onClick={rename}
        >
          {draft === null ? <Pencil size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
        </button>
        <button type="button" title="Delete" aria-label={`Delete ${name}`} onClick={onRemove}>
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
      {open && (
        <ul className={styles.tabs}>
          {tabs.map((tab) => (
            <li key={tab}>{tab}</li>
          ))}
        </ul>
      )}
    </li>
  );
}
