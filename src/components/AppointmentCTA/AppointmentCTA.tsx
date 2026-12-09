import { DOCTORS } from '../../data/content';
import { PortraitPlaceholder } from '../ui/Placeholders';
import { ArrowUpRight } from '../ui/Icons';
import btn from '../ui/Button.module.css';
import { CTA_WAVES_LEFT, CTA_WAVES_RIGHT } from './waves';
import styles from './AppointmentCTA.module.css';

function Waves({ side }: { side: 'left' | 'right' }) {
  const paths = side === 'left' ? CTA_WAVES_LEFT : CTA_WAVES_RIGHT;
  return (
    <svg
      className={`${styles.waves} ${side === 'left' ? styles.wavesLeft : styles.wavesRight}`}
      viewBox={side === 'left' ? '0 0 300 390' : '690 0 300 390'}
      preserveAspectRatio={side === 'left' ? 'xMinYMid slice' : 'xMaxYMid slice'}
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
    </svg>
  );
}

export function AppointmentCTA() {
  return (
    <section id="appointment" className={`container ${styles.section}`} aria-labelledby="cta-title">
      <div className={styles.banner}>
        <Waves side="left" />
        <Waves side="right" />

        <div className={styles.content}>
          <ul className={styles.avatars} aria-label="Наши врачи">
            {DOCTORS.slice(0, 3).map((d) => (
              <li key={d.id} className={styles.avatar}>
                <PortraitPlaceholder src={d.photo} alt={`${d.name} — фото-заглушка`} />
              </li>
            ))}
          </ul>
          <h2 id="cta-title" className={styles.title}>
            Запишитесь на <br className={styles.br} />
            консультацию и получите <br className={styles.br} />
            персональный план лечения
          </h2>
          <p className={styles.text}>
            На приёме стоматолог ответит на ваши вопросы и обсудит с вами варианты лечения. Если у вас уже есть снимки
            зубов, возьмите их с собой.
          </p>
          <a className={`${btn.button} ${btn.light} ${styles.button}`} href="#contacts">
            Записаться на приём
            <ArrowUpRight size={15} className={btn.icon} />
          </a>
        </div>
      </div>
    </section>
  );
}
