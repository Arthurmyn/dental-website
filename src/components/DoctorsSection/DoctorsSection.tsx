import { useState, type CSSProperties } from 'react';
import { CLINIC, DOCTORS } from '../../data/content';
import { PortraitPlaceholder } from '../ui/Placeholders';
import { ArrowLeft, ArrowRight } from '../ui/Icons';
import styles from './DoctorsSection.module.css';

/**
 * Portrait slots of the scattered composition, in design px on a 1472px-wide stage:
 * x = left edge relative to the stage centre, y = top, s = square size.
 * The layout is mirror-symmetric around the centre, as in the reference.
 */
const SLOTS = [
  { x: -718, y: 103, s: 141 },
  { x: -504, y: 169, s: 141 },
  { x: -310, y: 259, s: 106 },
  { x: 204, y: 259, s: 106 },
  { x: 363, y: 169, s: 141 },
  { x: 577, y: 103, s: 141 },
  { x: -736, y: 316, s: 175 },
  { x: -520, y: 357, s: 175 },
  { x: -304, y: 379, s: 175 },
  { x: -87.5, y: 397, s: 175 },
  { x: 129, y: 379, s: 175 },
  { x: 345, y: 357, s: 175 },
  { x: 561, y: 316, s: 175 },
] as const;

export function DoctorsSection() {
  const [offset, setOffset] = useState(0);
  const total = DOCTORS.length;
  const shift = (delta: number) => setOffset((o) => (o + delta + total) % total);

  return (
    <section id="doctors" className={styles.section} aria-labelledby="doctors-title">
      <div className={styles.stage}>
        <div className={styles.center}>
          <h2 id="doctors-title" className={styles.title}>
            Врачи стоматологии
            <span className={styles.brand}>«{CLINIC.name}»</span>
          </h2>
          <p className={styles.subtitle}>Выберите своего стоматолога и запишитесь на консультацию</p>
          <a className={styles.cta} href="#appointment">
            Выбрать своего врача
            <span className={styles.ctaIcon}>
              <ArrowRight size={16} />
            </span>
          </a>
        </div>

        <ul className={styles.slots} aria-live="polite">
          {SLOTS.map((slot, i) => {
            const doctor = DOCTORS[(i + offset) % total];
            const style = { '--x': slot.x, '--y': slot.y, '--s': slot.s } as CSSProperties;
            return (
              <li key={i} className={styles.slot} style={style}>
                <a href="#appointment" className={styles.slotLink} aria-label={`${doctor.name}${doctor.role ? `, ${doctor.role}` : ''}: записаться`}>
                  <PortraitPlaceholder
                    key={doctor.id}
                    className={styles.portrait}
                    src={doctor.photo}
                    alt={`${doctor.name} — фото-заглушка`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className={styles.arrows}>
          <button type="button" className={styles.arrow} onClick={() => shift(-1)} aria-label="Предыдущие врачи">
            <ArrowLeft size={16} />
          </button>
          <button type="button" className={styles.arrow} onClick={() => shift(1)} aria-label="Следующие врачи">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
