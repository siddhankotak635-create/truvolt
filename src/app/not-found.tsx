import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MotionScope } from '@/lib/motion/MotionScope';
import { Button } from '@/components/shared/Button';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { RequestedPath } from '@/components/shared/RequestedPath';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for does not exist.',
};

/** The live feeders: one per page, with a fact taken from that page. */
const FEEDERS = [
  { label: 'Company', href: '/about', note: 'Making transformers since 1970' },
  { label: 'Products', href: '/products', note: '25 kVA to 36 MVA' },
  { label: 'Portfolio', href: '/portfolio', note: 'In service in nine countries' },
  { label: 'Quality', href: '/quality', note: 'Tested to IS\u00a0/\u00a0IEC standards' },
  { label: 'Contact', href: '/contact', note: 'Proposals in 48 to 72 hours' },
];

const order = (i: number) => ({ '--i': i }) as CSSProperties;

const Ring = () => (
  <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22.5" pathLength={1} />
  </svg>
);

/**
 * 404 drawn as a single-line diagram, the drawing every substation starts from: supply →
 * transformer (two rings) → busbar → one feeder per page. Closed breakers are the pages that
 * exist; the last feeder is the address that was asked for, with its switch open.
 */
export default function NotFound() {
  return (
    <MotionScope>
      <section id="top" className={styles.hero}>
        <div className={`container grid12 ${styles.grid}`}>
          <div className={styles.copy}>
            <Eyebrow data-tv-reveal="" className={styles.eyebrow}>
              Error 404
            </Eyebrow>
            <h1 data-tv-split="" className={`h1 ${styles.title}`}>
              No power on this line.
            </h1>
          </div>
          <div data-tv-reveal="" className={styles.aside}>
            <p>This page does not exist, or it has moved. Every other line is live.</p>
            <Button href="/" arrow magnet>
              Back to Home
            </Button>
          </div>
        </div>

        <div className="container">
          <div className={styles.diagram}>
            <span className={styles.incomer} aria-hidden="true" />
            <Ring />
            <Ring />
            <ul className={styles.feeders}>
              {FEEDERS.map((f, i) => (
                <li key={f.href} style={order(i)}>
                  <Link href={f.href} className={styles.feeder}>
                    <span className={styles.drop} aria-hidden="true">
                      <span className={styles.line} />
                      <span className={styles.breaker} />
                      <span className={styles.pulse} />
                    </span>
                    <span className={styles.label}>{f.label}</span>
                    <span className={styles.note}>{f.note}</span>
                  </Link>
                </li>
              ))}
              <li style={order(FEEDERS.length)}>
                <div className={`${styles.feeder} ${styles.dead}`}>
                  <span className={styles.drop} aria-hidden="true">
                    <span className={styles.stub} />
                    <span className={styles.blade} />
                    <span className={styles.tail} />
                  </span>
                  <RequestedPath className={styles.path} />
                  <span className={styles.note}>Page not found</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </MotionScope>
  );
}
