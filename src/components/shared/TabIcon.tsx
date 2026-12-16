'use client';

import { useEffect } from 'react';

/**
 * Browser-tab icon: the round mark from the Truvolt logo (T with lightning across its bar),
 * energised while the visitor is on this tab and switched off while they are on another one.
 * Coming back plays one short strike (the bolt runs across, the T lights), then it stays steady.
 *
 * Simplified for 16px: the "e" and "c" letters are left out and the lightning is a single bolt.
 * The energised icon is the static file in /public (also used by search results, bookmarks and
 * browsers that cannot swap icons). The other frames are inline, so a swap never waits on the
 * network.
 */
const ICON_ON = '/logo-icon.svg';
const SELECTOR = 'link[rel="icon"][type="image/svg+xml"]';
/** Browsers redraw tab icons lazily: much shorter than this and frames get skipped. */
const FRAME_MS = 160;

// Light badge with a dark T, like the white version of the logo: it stands out on dark and light
// tab bars alike. The energised file in /public uses the same shapes with the bolt in #7fb2ff.
const INK = '#161819';
const LIVE = '#DCE7F3';
const IDLE = '#6f7b87';

const T = 'M6.2 6H25.8A14 14 0 0 1 29.86 14H18V29.86A14 14 0 0 1 14 29.86V14H2.14A14 14 0 0 1 6.2 6z';
const BOLT = 'M6 12.6 17 6 15.6 9 26 7.6 15 14 16.4 11z';
const BOLT_START = 'M6 12.6 17 6 15.6 9 16.4 11z';

/** One frame: the badge colour and, while there is current, the (white) bolt. */
function frame(badge: string, bolt?: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="${badge}"/>` +
    `<path fill="${INK}" d="${T}"/>${bolt ? `<path fill="#fff" d="${bolt}"/>` : ''}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const ICON_OFF = frame(IDLE);
const POWER_UP = [frame(IDLE, BOLT_START), frame(IDLE, BOLT), frame(LIVE, BOLT)];

export function TabIcon() {
  useEffect(() => {
    let timers: number[] = [];
    // Looked up on every swap: Next may replace the <link> when the route changes.
    const show = (href: string) => document.querySelector<HTMLLinkElement>(SELECTOR)?.setAttribute('href', href);
    const clear = () => {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    };
    const update = () => {
      clear();
      if (document.hidden) {
        show(ICON_OFF);
        return;
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        show(ICON_ON);
        return;
      }
      [...POWER_UP, ICON_ON].forEach((href, i) => timers.push(window.setTimeout(() => show(href), i * FRAME_MS)));
    };
    if (document.hidden) update(); // opened in a background tab
    document.addEventListener('visibilitychange', update);
    return () => {
      document.removeEventListener('visibilitychange', update);
      clear();
      show(ICON_ON);
    };
  }, []);

  return null;
}
