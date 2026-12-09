import toothCt from '../../assets/tooth-ct.png';
import implantIcon from '../../assets/implant-icon.png';
import toothWhite from '../../assets/tooth-white.png';
import { HERO, type Lines } from '../../data/content';
import styles from './Hero.module.css';

/** Fixed visual slots; the text for each comes from the active clinic profile (HERO.cards). */
const SLOTS = [
  { kind: 'image', image: toothCt, imageClass: styles.imgCt },
  { kind: 'text' },
  { kind: 'image', image: implantIcon, imageClass: styles.imgImplant },
  { kind: 'text' },
  { kind: 'image', image: toothWhite, imageClass: styles.imgTooth },
] as const;

function TwoLines({ lines }: { lines: Lines }) {
  return (
    <>
      {lines[0]}
      {lines.length > 1 ? (
        <>
          <br />
          {lines[1]}
        </>
      ) : null}
    </>
  );
}

export function FeatureCards() {
  return (
    <ul className={styles.features}>
      {SLOTS.map((slot, i) => {
        const lines = HERO.cards[i];
        return (
          <li key={lines.join(' ')}>
            <a className={styles.feature} href="#services">
              {slot.kind === 'image' ? (
                <>
                  <img className={`${styles.featureImg} ${slot.imageClass}`} src={slot.image} alt="" aria-hidden="true" />
                  <span className={styles.caption}>
                    <TwoLines lines={lines} />
                  </span>
                </>
              ) : (
                <span className={styles.statement}>
                  <TwoLines lines={lines} />
                </span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
