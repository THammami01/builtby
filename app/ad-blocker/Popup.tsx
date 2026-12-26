import styles from './Popup.module.css';

export type Unit = 'videos' | 'minutes';

interface PopupProps {
  blocking: boolean;
  onBlocking: (blocking: boolean) => void;
  unit: Unit;
  onUnit: (unit: Unit) => void;
  /** The video ads skipped on this visit. */
  skipped: { ads: number; seconds: number };
}

const LABELS = {
  videos: { one: 'video', many: 'videos', done: 'skipped' },
  minutes: { one: 'minute', many: 'minutes', done: 'saved' },
} as const;

/** What the extension had counted in the README's screenshot. This visit's come on top. */
const COUNTED = {
  videos: { total: 542, today: 0, week: 5, month: 44 },
  minutes: { total: 402, today: 0, week: 2, month: 35 },
} as const;

const PERIODS = [
  { key: 'today', label: 'today' },
  { key: 'week', label: 'this week' },
  { key: 'month', label: 'this month' },
] as const;

/** The extension's popup: its switch, and what it kept count of. */
export function Popup({ blocking, onBlocking, unit, onUnit, skipped }: PopupProps) {
  const more = unit === 'videos' ? skipped.ads : Math.ceil(skipped.seconds / 60);
  const counted = COUNTED[unit];
  const { one, many, done } = LABELS[unit];
  const name = (count: number) => (count === 1 ? one : many);

  return (
    <section className={styles.popup} aria-label="YouTube Ad Blocker">
      <label className={styles.switch}>
        YouTube Ad Blocker
        <input type="checkbox" role="switch" checked={blocking} onChange={(event) => onBlocking(event.target.checked)} />
      </label>
      <div className={styles.units}>
        <button type="button" aria-pressed={unit === 'videos'} onClick={() => onUnit('videos')}>
          Videos
        </button>
        <button type="button" aria-pressed={unit === 'minutes'} onClick={() => onUnit('minutes')}>
          Minutes
        </button>
      </div>
      <p className={styles.count}>
        <strong>{counted.total + more}</strong> {name(counted.total + more)} {done}
      </p>
      <ul className={styles.periods}>
        {PERIODS.map(({ key, label }) => (
          <li key={key}>
            <img src="/ad-blocker/youtube.webp" width="52" height="52" alt="" />
            {counted[key] + more} {name(counted[key] + more)}
            <br />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
