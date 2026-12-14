import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { EQUIPMENT } from '@/data/products';
import { MotionScope } from '@/lib/motion/MotionScope';
import styles from './OtherEquipment.module.css';

/** Matches the grid: 3 columns from 1100px (capped with the container), 2 at tablet, 1 on phones. */
const SIZES = '(min-width: 2400px) 680px, (min-width: 1100px) 31vw, (min-width: 768px) 48vw, 100vw';

/**
 * "Other equipment" on /products, below the explorer: CT & PT, VCB and Bus duct.
 * Not product lines (no tab, no deep link): each card is a photo, a name, one line
 * and an "Enquire" link to /contact. The link's hit area covers the whole card.
 * Reveals run in their own MotionScope (outside the explorer's keyed scope, so a
 * product switch does not replay them).
 */
export function OtherEquipment() {
  return (
    <MotionScope
      as="section"
      id="other-equipment"
      aria-labelledby="equipment-title"
      className={styles.section}
      core={{ intro: false }}
    >
      <div className={styles.head}>
        <div className={styles.heading}>
          <Eyebrow data-tv-reveal="" className={styles.eyebrow}>
            Other equipment
          </Eyebrow>
          <h2 id="equipment-title" data-tv-reveal="" className={styles.title}>
            Switchgear and Metering Equipment
          </h2>
        </div>
        <p data-tv-reveal="" className={styles.intro}>
          Alongside our transformers, we supply the instrument transformers, breakers and bus ducts that complete a
          substation or plant distribution system.
        </p>
      </div>
      <ul className={styles.grid}>
        {EQUIPMENT.map((e) => (
          <li key={e.key} data-tv-reveal="" className={styles.item}>
            <article className={styles.card}>
              <div className={styles.media}>
                <Image src={e.image.src} alt={e.alt} fill sizes={SIZES} className={styles.img} />
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{e.title}</h3>
                <p className={styles.copy}>{e.copy}</p>
                <Link href="/contact" aria-label={`Enquire about ${e.title}`} className={styles.link}>
                  Enquire <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </MotionScope>
  );
}
