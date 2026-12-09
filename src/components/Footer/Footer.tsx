import mapPlaceholder from '../../assets/map-placeholder.jpg';
import { CLINIC, FOOTER_NAV } from '../../data/content';
import { ArrowUpRight, Clock } from '../ui/Icons';
import { SocialIcon, SOCIAL_LABELS } from '../ui/SocialIcon';
import { Logo } from '../Header/Logo';
import btn from '../ui/Button.module.css';
import { ClinicAddress } from './ClinicAddress';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className="container">
        <div className={styles.cards}>
          <div className={`${styles.card} ${styles.map}`}>
            {/* Placeholder for the interactive map embed. */}
            <img className={styles.mapImage} src={mapPlaceholder} alt="" aria-hidden="true" />
            <a
              className={`${btn.button} ${btn.primary} ${styles.route}`}
              href={CLINIC.mapUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              Построить маршрут <ArrowUpRight size={13} className={btn.icon} />
            </a>
          </div>

          <div className={styles.card}>
            <div className={styles.brand}>
              <Logo size={30} />
              <span className={styles.brandName}>
                {CLINIC.nameLines[0]}
                <br />
                {CLINIC.nameLines[1]}
              </span>
            </div>
            <ClinicAddress />
          </div>

          <div className={styles.card}>
            <a className={styles.phone} href={CLINIC.phoneHref}>
              {CLINIC.phone}
            </a>
            <p className={styles.hours}>
              <Clock size={13} />
              {CLINIC.hoursLong}
            </p>
            {CLINIC.email ? (
              <a className={styles.email} href={`mailto:${CLINIC.email}`}>
                {CLINIC.email}
              </a>
            ) : (
              <p className={styles.email}>{CLINIC.addressFull}</p>
            )}
            <ul className={styles.socials}>
              {CLINIC.socials.slice(0, 3).map((s) => (
                <li key={s.kind}>
                  <a href={s.url} target="_blank" rel="noreferrer noopener">
                    <SocialIcon kind={s.kind} /> {SOCIAL_LABELS[s.kind]}
                  </a>
                </li>
              ))}
            </ul>
            <a className={`${btn.button} ${btn.primary} ${styles.book}`} href="#appointment">
              Записаться на приём
            </a>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Навигация в подвале">
          {FOOTER_NAV.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className={styles.contacts} href="#contacts">
            Контакты <ArrowUpRight size={14} />
          </a>
        </nav>

        <div className={styles.legal}>
          <span>{CLINIC.company}</span>
          <a href="#contacts">Лицензия</a>
          <a href="#contacts">Политика обработки персональных данных</a>
        </div>

        <p className={styles.disclaimer}>
          Имеются противопоказания.
          <br />
          Необходима консультация специалиста.
        </p>

        <div className={styles.fine}>
          <p>Материалы сайта носят информационный характер. План лечения подбирает врач на консультации.</p>
          <p>Цены на сайте не являются публичной офертой. Стоимость услуг можно уточнить в клинике.</p>
        </div>
      </div>
    </footer>
  );
}
