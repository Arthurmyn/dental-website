import { useEffect, useState } from 'react';
import { CLINIC, NAV, type NavItem } from '../../data/content';
import { ArrowUpRight, ChevronDown, Close, Eye, MapPin, Menu, Phone } from '../ui/Icons';
import { Dropdown } from '../ui/Dropdown';
import { Logo } from './Logo';
import btn from '../ui/Button.module.css';
import styles from './Header.module.css';

function NavLinks({ items, className }: { items: NavItem[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.label}>
          {item.children ? (
            <Dropdown
              triggerClassName={styles.navLink}
              trigger={
                <>
                  {item.label}
                  <ChevronDown size={14} className={styles.navChevron} />
                </>
              }
            >
              <ul className={styles.menu}>
                {item.children.map((child) => (
                  <li key={child.label}>
                    <a className={styles.menuLink} href={child.href}>
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Dropdown>
          ) : (
            <a className={styles.navLink} href={item.href}>
              {item.label}
              {item.badge ? (
                <span className={styles.badge} aria-label={`${item.badge} акции`}>
                  {item.badge}
                </span>
              ) : null}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Single-clinic address block; opens the clinic on the map. */
function ClinicAddress() {
  return (
    <a
      className={styles.location}
      href={CLINIC.mapUrl}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${CLINIC.addressFull} — открыть на карте`}
    >
      <span className={styles.iconCircle}>
        <MapPin size={18} />
      </span>
      <span className={styles.stack}>
        <span className={styles.strong}>{CLINIC.address}</span>
        <span className={styles.sub}>{CLINIC.city}, открыть на карте</span>
      </span>
      <ArrowUpRight size={14} className={styles.locationChevron} />
    </a>
  );
}

function Promo({ onClick }: { onClick?: () => void }) {
  if (!CLINIC.promo) return null;
  return (
    <a className={styles.promo} href="#appointment" onClick={onClick}>
      <span aria-hidden="true">🔥</span> {CLINIC.promo}
    </a>
  );
}

export function Header() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 160);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Full header (desktop) */}
      <header className={`container ${styles.header}`}>
        <div className={styles.top}>
          <a className={styles.brand} href="#top" aria-label={`${CLINIC.name} — на главную`}>
            <Logo size={36} />
            <span className={styles.brandName}>
              {CLINIC.nameLines[0]}
              <br />
              {CLINIC.nameLines[1]}
            </span>
          </a>
          <span className={styles.tagline}>
            {CLINIC.tagline[0]}
            <br />
            {CLINIC.tagline[1]}
          </span>

          <div className={styles.actions}>
            <ClinicAddress />
            <a className={styles.phone} href={CLINIC.phoneHref}>
              <span className={styles.iconCircle}>
                <Phone size={17} />
              </span>
              <span className={styles.stack}>
                <span className={styles.strong}>{CLINIC.phone}</span>
                <span className={styles.sub}>{CLINIC.hours}</span>
              </span>
            </a>
            <button type="button" className={`${styles.iconCircle} ${styles.eye}`} aria-label="Версия для слабовидящих">
              <Eye size={18} />
            </button>
            <a className={`${btn.button} ${btn.primary} ${styles.cta}`} href="#appointment">
              Записаться на приём
            </a>
          </div>
        </div>

        <nav className={styles.navRow} aria-label="Основное меню">
          <NavLinks items={NAV} className={styles.nav} />
          <Promo />
        </nav>
      </header>

      {/* Compact bar that slides in after scrolling (desktop) */}
      <div className={styles.compactWrap} data-visible={compact} aria-hidden={!compact} inert={!compact}>
        <div className={`container ${styles.compact}`}>
          <a href="#top" className={styles.compactLogo} aria-label="Наверх">
            <Logo size={26} />
          </a>
          <nav aria-label="Основное меню (закреплённое)">
            <NavLinks items={NAV} className={styles.nav} />
          </nav>
          <a className={`${btn.button} ${btn.primary} ${styles.compactCta}`} href="#appointment">
            Записаться на приём
          </a>
        </div>
      </div>

      {/* Mobile / tablet header */}
      <header className={styles.mobile} data-open={menuOpen}>
        <div className={`container ${styles.mobileBar}`}>
          <a className={styles.brand} href="#top" aria-label={`${CLINIC.name} — на главную`} onClick={closeMenu}>
            <Logo size={34} />
            <span className={styles.brandName}>
              {CLINIC.nameLines[0]}
              <br />
              {CLINIC.nameLines[1]}
            </span>
          </a>
          <div className={styles.mobileActions}>
            <a className={styles.iconCircle} href={CLINIC.phoneHref} aria-label={`Позвонить: ${CLINIC.phone}`}>
              <Phone size={17} />
            </a>
            <a className={`${btn.button} ${btn.primary} ${styles.mobileCta}`} href="#appointment">
              Записаться
            </a>
            <button
              type="button"
              className={`${styles.iconCircle} ${styles.burger}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <Close size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <div id="mobile-menu" className={styles.drawer} hidden={!menuOpen}>
          <nav className="container" aria-label="Мобильное меню">
            <ul className={styles.drawerNav}>
              {NAV.map((item) => (
                <li key={item.label}>
                  <a href={item.href} onClick={closeMenu}>
                    {item.label}
                    {item.badge ? <span className={styles.badge}>{item.badge}</span> : null}
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.drawerInfo}>
              <a className={styles.strong} href={CLINIC.mapUrl} target="_blank" rel="noreferrer noopener">
                {CLINIC.addressFull}
              </a>
              <a className={styles.strong} href={CLINIC.phoneHref}>
                {CLINIC.phone}
              </a>
              <p className={styles.sub}>{CLINIC.hours}</p>
              <Promo onClick={closeMenu} />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
