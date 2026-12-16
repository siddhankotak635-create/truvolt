'use client';

import { useEffect } from 'react';

/**
 * Browser-tab icon: a transformer that is energised while the visitor is on this tab and
 * switched off while they are on another one. Coming back plays one short power-up (the three
 * phases light in turn, then the cooling fins), then the icon stays steady.
 *
 * The energised icon is the static file in /public (also used by search results, bookmarks and
 * browsers that cannot swap icons). The other frames are inline, so a swap never waits on the
 * network. Drawn on a 2-unit grid: every edge lands on a whole pixel at 16px.
 */
const ICON_ON = '/transformer-icon.svg';
const SELECTOR = 'link[rel="icon"][type="image/svg+xml"]';
/** Browsers redraw tab icons lazily: much shorter than this and frames get skipped. */
const FRAME_MS = 160;

// Site palette: ink badge (echoes the round mark in the logo), pale surface blue. The energised
// file in /public uses the same shapes with the fins in the brand accent, #0462d3.
const INK = '#161819';
const LIVE = '#DCE7F3';
const IDLE = '#6f7b87';
const GLOW = '#7fb2ff';

const BUSHINGS = ['M8 6h4v6H8z', 'M14 4h4v8h-4z', 'M20 6h4v6h-4z'];
const GAPS = ['M12 8h2v2h-2z', 'M18 8h2v2h-2z'];
const TANK = 'M6 12h20v2H6zM8 14h16v12H8z';
const FINS = 'M10 16h2v8h-2zM14 16h4v8h-4zM20 16h2v8h-2z';

/** One frame: how many phases are live, which gaps glow between them, and the tank and fin colours. */
function frame(live: number, gaps: number[], tank: string, fins: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="${INK}"/>` +
    BUSHINGS.map((d, i) => `<path fill="${i < live ? LIVE : IDLE}" d="${d}"/>`).join('') +
    gaps.map((i) => `<path fill="${GLOW}" d="${GAPS[i]}"/>`).join('') +
    `<path fill="${tank}" d="${TANK}"/><path fill="${fins}" d="${FINS}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const ICON_OFF = frame(0, [], IDLE, INK);
const POWER_UP = [frame(1, [0], IDLE, INK), frame(2, [1], IDLE, INK), frame(3, [0, 1], LIVE, GLOW)];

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
