'use client';

import { Play } from 'lucide-react';
import { useState } from 'react';
import { VIDEO } from './links';
import styles from './Video.module.css';

const focus = (player: HTMLIFrameElement | null) => player?.focus();

/** The demo. YouTube's player only loads once it's asked for, so until then YouTube hears nothing of the visit. */
export function Video() {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={styles.video}>
      {playing ? (
        <iframe
          ref={focus}
          src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0`}
          title="Interline demo"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <a
          href={`https://youtu.be/${VIDEO}`}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            setPlaying(true);
          }}
        >
          <img
            src="/interline/demo.avif"
            width="1752"
            height="1080"
            loading="lazy"
            alt="A woman talks to the camera in her kitchen. The captions are in German, with English under them: “Hallo Freunde, herzlich willkommen zu”, “Hello friends, welcome to”."
          />
          <span className={styles.play}>
            <Play size={20} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            Play the demo
          </span>
        </a>
      )}
      <figcaption>Kaffeepause, by Slow German with Agata. Nothing loads from YouTube until you press play.</figcaption>
    </figure>
  );
}
