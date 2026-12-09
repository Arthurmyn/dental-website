import ctCard from '../../assets/card-ct.webp';
import implantCard from '../../assets/card-implant.webp';
import { SERVICES } from '../../data/content';
import { ArrowUpRight, ChevronRight } from '../ui/Icons';
import btn from '../ui/Button.module.css';
import styles from './ServicesSection.module.css';

function LinkList({ items, dark = false }: { items: readonly string[]; dark?: boolean }) {
  return (
    <ul className={`${styles.list} ${dark ? styles.listDark : ''}`}>
      {items.map((item) => (
        <li key={item}>
          <a className={styles.row} href="#appointment">
            <span>{item}</span>
            <ChevronRight size={14} className={styles.chevron} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function CardHeading({ title }: { title: string }) {
  return (
    <a className={styles.cardHead} href="#services">
      <h3 className={styles.cardTitle}>
        {title}
      </h3>
      <ArrowUpRight size={14} className={styles.headArrow} />
    </a>
  );
}

export function ServicesSection() {
  const { treatment, featured, implants, prosthetics, popular } = SERVICES;
  return (
    <section id="services" className={`container ${styles.section}`} aria-labelledby="services-title">
      <h2 id="services-title" className={styles.title}>
        Услуги стоматологии
      </h2>

      <div className={styles.grid}>
        <article className={`${styles.card} ${styles.treatment}`}>
          <CardHeading title={treatment.title} />
          <LinkList items={treatment.items} />
        </article>

        <a className={`${styles.card} ${styles.dark} ${styles.ct}`} href="#appointment">
          <img className={styles.media} src={ctCard} alt="" aria-hidden="true" />
          <span className={styles.roundArrow} aria-hidden="true">
            <ArrowUpRight size={13} />
          </span>
          <span className={styles.ctBody}>
            <span className={styles.cardTitle}>{featured.title}</span>
            <span className={styles.ctText}>{featured.description}</span>
            {featured.price ? (
              <span className={styles.price}>{featured.price}</span>
            ) : (
              <span className={styles.priceNote}>{featured.priceFallback}</span>
            )}
          </span>
        </a>

        <article className={`${styles.card} ${styles.popular}`}>
          <h3 className={styles.cardTitle}>Популярные услуги</h3>
          <ul className={styles.pills}>
            {popular.map((p) => (
              <li key={p}>
                <a className={styles.pill} href="#appointment">
                  {p}
                </a>
              </li>
            ))}
          </ul>
          <a className={`${btn.button} ${btn.primary} ${styles.all}`} href="#services">
            Все услуги <ArrowUpRight size={13} className={btn.icon} />
          </a>
        </article>

        <article className={`${styles.card} ${styles.dark} ${styles.implants}`}>
          <img className={styles.media} src={implantCard} alt="" aria-hidden="true" />
          <div className={styles.implantsBody}>
            <CardHeading title={implants.title} />
            <LinkList items={implants.items} dark />
          </div>
        </article>

        <article className={`${styles.card} ${styles.prosthetics}`}>
          <CardHeading title={prosthetics.title} />
          <LinkList items={prosthetics.items} />
        </article>
      </div>
    </section>
  );
}
