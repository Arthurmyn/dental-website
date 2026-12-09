import { FOUNDER } from '../../data/content';
import { CutoutPlaceholder } from '../ui/Placeholders';
import { ArrowUpRight } from '../ui/Icons';
import styles from './FounderSection.module.css';

export function FounderSection() {
  if (!FOUNDER) return null;
  return (
    <section id="founder" className="container" aria-labelledby="founder-title">
      <figure className={styles.card}>
        <svg className={styles.quote} viewBox="0 0 57 42" aria-hidden="true">
          <path d="M0 42V27.5C0 12.6 7.4 3.4 21.4 0l2.7 5.4C16.2 8 12 13 11.4 19.6H22V42H0Zm33 0V27.5C33 12.6 40.4 3.4 54.4 0L57 5.4C49.2 8 45 13 44.4 19.6H55V42H33Z" />
        </svg>
        <div className={styles.content}>
          <h2 id="founder-title" className={styles.title}>
            Как выбрать свою клинику, <br className={styles.br} />
            своего стоматолога?
          </h2>
          <blockquote className={styles.text}>
            <p>{FOUNDER.quote}</p>
          </blockquote>
          <figcaption className={styles.author}>
            <span className={styles.name}>{FOUNDER.name}</span>
            <span className={styles.role}>{FOUNDER.role}</span>
            {FOUNDER.fullTextUrl ? (
              <a className={styles.link} href={FOUNDER.fullTextUrl}>
                Полное обращение <ArrowUpRight size={13} />
              </a>
            ) : null}
          </figcaption>
        </div>
        <CutoutPlaceholder
          variant="founder"
          src={FOUNDER.photo}
          className={styles.portrait}
          alt="Портрет основателя клиники — заглушка, будет заменено"
        />
      </figure>
    </section>
  );
}
