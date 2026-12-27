'use client';

import { ChevronDown } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { Sentences } from '../Sentences';
import { Bar } from './Bar';
import { Badge } from './logo';
import { Popup } from './Popup';
import { Profile } from './Profile';
import { placeIn, type Size } from './sizes';
import styles from './Stage.module.css';
import { INITIAL, turn, type View } from './view';

interface StageProps {
  view: View;
  onChange: (view: View) => void;
  headline: ReactNode;
}

/** A LinkedIn profile with the extension on it, which works as the real one does. */
export function Stage({ view, onChange, headline }: StageProps) {
  const { on, theme, collapsed } = view;
  const size = on ? view.size : null;
  const room = useRef<HTMLDivElement>(null);
  const place = usePlace(room, size);
  const toggle = useRef<HTMLInputElement>(null);
  const collapse = useRef<HTMLButtonElement>(null);
  const pill = useRef<HTMLButtonElement>(null);

  /** For a button that goes away when it's pressed: the keyboard carries on from `next`. */
  function changeTo(changed: View, next: RefObject<HTMLElement | null>) {
    flushSync(() => onChange(changed));
    next.current?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.stage} data-theme={theme} data-sized={size !== null}>
      <div className={styles.layout}>
        <div className={styles.popup}>
          <Popup on={on} onTurn={(next) => onChange(turn(next, view))} toggle={toggle} />
        </div>
        <div className={styles.bar} inert={!on || collapsed}>
          <div>
            <Bar
              view={view}
              onChange={onChange}
              scale={place?.scale ?? 1}
              onCollapse={() => changeTo({ ...view, collapsed: true }, pill)}
              onTurnOff={() => changeTo(turn(false, view), toggle)}
              collapse={collapse}
            />
          </div>
        </div>
        <div ref={room} className={styles.room}>
          <div
            className={styles.page}
            style={size && place ? { ...size, transform: `translate(${place.left}px, ${place.top}px) scale(${place.scale})` } : undefined}
          >
            <Profile on={on} full={size === null} headline={headline} />
          </div>
          {on && collapsed && (
            <button
              ref={pill}
              type="button"
              className={styles.pill}
              onClick={() => changeTo({ ...view, collapsed: false }, collapse)}
            >
              <Badge />
              Read only
              <ChevronDown size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Where a page of `size` goes in the room there is, also after the window changes. */
function usePlace(room: RefObject<HTMLElement | null>, size: Size | null) {
  const [space, setSpace] = useState<Size | null>(null);

  useLayoutEffect(() => {
    if (!size) return;
    const watcher = new ResizeObserver(([entry]) => setSpace(entry!.contentRect));
    watcher.observe(room.current!);
    return () => watcher.disconnect();
  }, [room, size]);

  return size && space && placeIn(space, size);
}

/** The stage as a picture of itself, for the home page: there, all of it is the link to the app's page. */
export function Picture() {
  return (
    <div className={styles.picture} inert>
      <Stage view={INITIAL} onChange={() => {}} headline={<p>{HEADLINE}</p>} />
    </div>
  );
}

export const HEADLINE = <Sentences>{['Hide the pencils.', 'See what visitors see.']}</Sentences>;
