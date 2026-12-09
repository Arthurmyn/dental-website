import heroPerson from '../../assets/hero-person.webp';
import { CLINIC, HERO } from '../../data/content';
import { CutoutPlaceholder } from '../ui/Placeholders';
import { ArrowRight } from '../ui/Icons';
import { FeatureCards } from './FeatureCards';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            {HERO.titleStart} <span className={styles.nowrap}>{CLINIC.cityIn}</span>
          </h1>
          <p className={styles.lead}>
            {HERO.lead}
          </p>
          <div className={styles.actions}>
            <a className={styles.call} href={CLINIC.phoneHref}>
              <span>Позвонить для записи</span>
              <span className={styles.callIcon}>
                <ArrowRight size={18} />
              </span>
            </a>
            <a className={styles.secondary} href="#doctors">
              Выбрать врача
            </a>
          </div>
        </div>

        <CutoutPlaceholder variant="patient" src={heroPerson} className={styles.portrait} alt="" />

        <FeatureCards />
      </div>
    </section>
  );
}
