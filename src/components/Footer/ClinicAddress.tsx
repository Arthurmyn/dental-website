import { CLINIC } from '../../data/content';
import { ArrowUpRight } from '../ui/Icons';
import styles from './Footer.module.css';

/** Address panel in the footer (the reference had a 4-clinic picker; Izumrud has one clinic). */
export function ClinicAddress() {
  return (
    <div className={styles.select}>
      <p className={styles.selectLabel}>Адрес клиники</p>
      <div className={styles.selectBox}>
        <p className={styles.selectCurrent}>{CLINIC.addressFull}</p>
        <p className={styles.selectOption}>{CLINIC.hoursLong}</p>
        <a className={styles.selectOption} href={CLINIC.mapUrl} target="_blank" rel="noreferrer noopener">
          Открыть на карте
          <ArrowUpRight size={13} />
        </a>
        <a className={styles.selectOption} href={CLINIC.phoneHref}>
          {CLINIC.phone}
        </a>
      </div>
    </div>
  );
}
