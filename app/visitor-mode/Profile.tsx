import { Eye, Pencil } from 'lucide-react';
import type { ReactNode } from 'react';
import { Person } from './logo';
import styles from './Profile.module.css';

/** The buttons under the name, and what each one is to a visitor. */
const BUTTONS = [
  { own: 'Open to', visitor: 'Connect' },
  { own: 'Add section', visitor: 'Message' },
  { own: 'Enhance profile', visitor: null },
  { own: 'Resources', visitor: 'More' },
];

interface ProfileProps {
  /** Whether it shows as visitors see it. */
  on: boolean;
  /** Whether it fills the stage, with the popup over its second column. */
  full: boolean;
  headline: ReactNode;
}

/** The profile of somebody who doesn't exist, with the headline on its cover. What only its owner sees is in coral. */
export function Profile({ on, full, headline }: ProfileProps) {
  return (
    <div className={styles.profile} data-on={on} data-full={full}>
      <div className={styles.column}>
        <div className={styles.top}>
          <div className={styles.cover}>
            {headline}
            <Edit />
          </div>
          <div className={styles.intro} aria-hidden="true">
            <svg className={styles.photo} viewBox="26 30 48 48">
              <Person />
            </svg>
            <Edit />
            <p className={styles.name}>Mila Brandt</p>
            <p>Product designer for Berlin startups</p>
            <p className={styles.quiet}>Berlin, Germany</p>
            <div className={styles.buttons}>
              {BUTTONS.map(({ own, visitor }) => {
                const label = on ? visitor : own;
                return label && <span key={own}>{label}</span>;
              })}
            </div>
          </div>
        </div>

        <Private>
          <p className={styles.title}>Dashboard</p>
          <p className={styles.who}>
            <Eye size={16} /> Private to you
          </p>
          <p className={styles.counts}>
            <span>
              <strong>48</strong> profile viewers
            </span>
            <span>
              <strong>21</strong> post impressions
            </span>
          </p>
        </Private>

        <Section title="About">
          <Edit />
          <p>I design software for small teams. Say hello.</p>
          <Lines />
        </Section>
        <Section title="Experience">
          <Edit />
          <Item />
          <Item />
          <Item />
        </Section>
        <Section title="Education">
          <Edit />
          <Item />
        </Section>
      </div>

      <div className={styles.column}>
        <Private>
          <p className={styles.title}>Profile language</p>
          <p>English</p>
          <hr />
          <p className={styles.title}>Public profile & URL</p>
          <p>linkedin.com/in/mila-from-berlin</p>
          <Pencil size={18} />
        </Private>
        <Section title="People you may know">
          {Array.from({ length: 6 }, (_, person) => (
            <Item key={person} round />
          ))}
        </Section>
      </div>
    </div>
  );
}

/** A pencil, which opens a form. */
function Edit() {
  return (
    <span className={styles.edit} aria-hidden="true">
      <Pencil size={18} />
    </span>
  );
}

/** A card that only the owner sees. */
function Private({ children }: { children: ReactNode }) {
  return (
    <div className={styles.private} aria-hidden="true">
      <div>
        <div className={styles.section}>{children}</div>
      </div>
    </div>
  );
}

/** A card that everybody sees. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.section}>
        <p className={styles.title}>{title}</p>
        {children}
      </div>
    </div>
  );
}

/** A job, a school or a person, in blocks. */
function Item({ round = false }: { round?: boolean }) {
  return (
    <div className={styles.item} data-round={round}>
      <Lines />
    </div>
  );
}

function Lines() {
  return (
    <span className={styles.lines}>
      <span />
      <span />
    </span>
  );
}
