import toothLarge from '../../assets/tooth-large.webp';
import { GroupPlaceholder } from '../ui/Placeholders';
import { CLINIC, REASONS } from '../../data/content';
import styles from './WhyChooseUs.module.css';

/** Visual slot of each reason card, in order: tone + position in the composition. */
const CARD_SLOTS = [
  { tone: styles.toneBlue, pos: styles.cardTeam },
  { tone: styles.toneGrey, pos: styles.cardDiagnostics },
  { tone: styles.toneSky, pos: styles.cardLab },
] as const;

export function WhyChooseUs() {
  return (
    <section id="why" className={`container ${styles.section}`} aria-labelledby="why-title">
      <div className={styles.stage}>
        <p className={styles.label}>Почему пациенты выбирают нас</p>

        <h2 id="why-title" className={styles.title}>
          <span>Один план</span>
          <span className={styles.indent}>лечения</span>
        </h2>

        <div className={styles.tooth} aria-hidden="true">
          <img src={toothLarge} alt="" />
        </div>

        <GroupPlaceholder className={styles.photo} alt="Семейное фото пациентов — заглушка, будет заменено" />

        {REASONS.map((r, i) => (
          <article key={r.key} className={`${styles.card} ${CARD_SLOTS[i].tone} ${CARD_SLOTS[i].pos}`}>
            <h3 className={styles.cardTitle}>
              {r.title[0]}
              {r.title.length > 1 ? (
                <>
                  <br />
                  {r.title[1]}
                </>
              ) : null}
            </h3>
            <p className={styles.cardText}>{r.text}</p>
          </article>
        ))}

        <p className={styles.since}>
          Лечим {CLINIC.cityIn}
          {CLINIC.since ? (
            <>
              <br />с&nbsp;{CLINIC.since} года
            </>
          ) : null}
        </p>
      </div>
    </section>
  );
}
