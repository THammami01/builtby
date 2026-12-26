'use client';

import { useEffect, useState, ViewTransition, type ReactNode } from 'react';
import { FirstScreen } from '../FirstScreen';
import { Popup, type Unit } from './Popup';
import { HEADLINE, Stage } from './Stage';

/** The first screen, with `children` in the bar under the page and its ads. */
export function Show({ children }: { children: ReactNode }) {
  const [blocking, setBlocking] = useState(false);
  const [unit, setUnit] = useState<Unit>('videos');
  const skipped = useAds(blocking);

  return (
    <FirstScreen
      stage={
        <ViewTransition name="ad-blocker" share="window" default="none">
          <Stage blocking={blocking} skipped={skipped.ads} headline={<h1>{HEADLINE}</h1>}>
            <Popup blocking={blocking} onBlocking={setBlocking} unit={unit} onUnit={setUnit} skipped={skipped} />
          </Stage>
        </ViewTransition>
      }
      hint={
        blocking
          ? 'Each video ad jumps to its end as it comes, and the banner is hidden.'
          : 'The ads are in red. Turn on the switch to see what it did.'
      }
    >
      {children}
    </FirstScreen>
  );
}

const between = (least: number, most: number) => least + Math.random() * (most - least);

/** Ads that come at random while they're being blocked, and how many seconds of them were skipped in all. */
function useAds(blocking: boolean) {
  const [skipped, setSkipped] = useState({ ads: 0, seconds: 0 });

  useEffect(() => {
    if (!blocking) return;
    const timer = setTimeout(
      () => setSkipped(({ ads, seconds }) => ({ ads: ads + 1, seconds: seconds + Math.round(between(6, 60)) })),
      between(1200, 4500),
    );
    return () => clearTimeout(timer);
  }, [blocking, skipped]);

  return skipped;
}
