'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { AddLanguage } from './AddLanguage';
import { headline, INITIAL, language, wordsBy, type Settings } from './captions';
import styles from './Stage.module.css';
import { openView, type View } from './view';

/** Whether the visitor paused the video, kept from one page to the next; null until they say. */
let chosen: boolean | null = null;

interface StageProps {
  settings?: Settings;
  /** Adds a caption line in one more language. Without it, there's no button for that. */
  onAddLanguage?: () => void;
}

/** The drawn video, with the headline as its captions. */
export function Stage({ settings = INITIAL, onAddLanguage }: StageProps) {
  const calm = usePrefersCalm();
  const [choice, setChoice] = useState(chosen);
  const playing = choice ?? !calm;

  function togglePlaying() {
    chosen = !playing;
    setChoice(chosen);
  }

  return (
    <div className={styles.stage}>
      <Scene wires={settings.languages.length} moving={playing} />
      <Captions settings={settings} playing={playing} finished={calm && choice === null} onAddLanguage={onAddLanguage} />
      <button type="button" className={styles.playback} aria-label={playing ? 'Pause' : 'Play'} onClick={togglePlaying}>
        {playing ? <Pause size={18} fill="currentColor" strokeWidth={0} /> : <Play size={18} fill="currentColor" strokeWidth={0} />}
      </button>
    </div>
  );
}

function Scene({ wires, moving }: { wires: number; moving: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<View | null>(null);

  // In layout effects, so the first frame is there before the browser paints.
  useLayoutEffect(() => {
    view.current = canvas.current && openView(canvas.current);
    return () => view.current?.close();
  }, []);
  useLayoutEffect(() => view.current?.set(wires, moving), [wires, moving]);

  return <canvas ref={canvas} className={styles.scene} aria-hidden="true" />;
}

interface CaptionsProps extends StageProps {
  settings: Settings;
  playing: boolean;
  /** Everything has been said already: for people who'd rather not see it move. */
  finished: boolean;
}

function Captions({ settings, playing, finished, onAddLanguage }: CaptionsProps) {
  const { languages, prefix, stream, position, direction } = useGliding(settings);
  const lines = languages.map((code) => ({ ...language(code), words: headline(code, languages.length) }));
  const spoken = lines[0]!.words;
  const word = useSpeech(spoken, playing, finished);
  const through = (count: number) => spoken.slice(0, count).join('').length / spoken.join('').length;

  return (
    <div className={styles.captions} data-position={position}>
      <div className={styles.lines} aria-hidden="true">
        {lines.map(({ code, tag, words }, line) => {
          const said = line === 0 ? word + 1 : wordsBy(through(word + 1), words);
          const before = line === 0 ? word : word === 0 ? 0 : wordsBy(through(word), words);
          // Lighting one word at a time: when none is new at this moment, the last one stays lit.
          const from = stream === 'word' ? Math.min(before, said - 1) : 0;
          return (
            <p
              key={code}
              className={styles.line}
              style={{ viewTransitionName: `caption-${code}` }}
              lang={code}
              dir={direction === 'default' ? 'ltr' : direction}
            >
              <span className={styles.box}>
                {prefix === 'tag' && `[${tag}] `}
                {prefix === 'dash' && '- '}
                {words.map((text, i) => {
                  const lit = stream === 'off' || (i >= from && i < said);
                  if (stream === 'appear' && !lit) return null;
                  return (
                    <span key={i} className={styles.word} data-lit={lit}>
                      {text}
                    </span>
                  );
                })}
              </span>
            </p>
          );
        })}
      </div>
      {onAddLanguage && <AddLanguage className={styles.add} count={settings.languages.length} onAdd={onAddLanguage} />}
    </div>
  );
}

let gliding: ViewTransition | null = null;

/**
 * The settings as the captions show them. The controls answer at once; the lines follow in a view transition, in which
 * each one glides to its new place.
 *
 * It's the browser's own because React ignores every event between asking for one and its start: whatever was clicked in
 * that moment would be lost.
 */
function useGliding(settings: Settings): Settings {
  const [shown, setShown] = useState(settings);

  useEffect(() => {
    if (settings === shown) return;
    if (!document.startViewTransition || matchMedia(CALM).matches) {
      setShown(settings);
      return;
    }
    const root = document.documentElement;
    root.dataset.gliding = ''; // for globals.css: only the lines move, and the rest of the page stays live
    const transition = document.startViewTransition(() => flushSync(() => setShown(settings)));
    gliding = transition;
    transition.ready.catch(() => {}); // cut short by the next one
    transition.finished.finally(() => {
      if (gliding === transition) delete root.dataset.gliding;
    });
  }, [settings]);

  return shown;
}

/** Says `words` over and over, with a pause after the last, and returns the index of the one being said. */
function useSpeech(words: readonly string[], playing: boolean, finished: boolean): number {
  const [at, setAt] = useState(0);
  const last = words.length - 1;
  const current = Math.min(at, last);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => setAt(current < last ? current + 1 : 0),
      current < last ? 170 + 42 * words[current]!.length : 4500,
    );
    return () => clearTimeout(timer);
  }, [current, last, playing, words[current]?.length]);

  return finished ? last : current;
}

const CALM = '(prefers-reduced-motion: reduce)';

function usePrefersCalm(): boolean {
  return useSyncExternalStore(
    (changed) => {
      const query = matchMedia(CALM);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => matchMedia(CALM).matches,
    () => false,
  );
}
