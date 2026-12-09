/**
 * Content consumed by the components: the active clinic profile plus shared site structure.
 * To switch clinics edit ./active.ts; clinic data lives in ./clinics/<id>.ts.
 */
import { activeClinic } from './active';

export type { Doctor, Lines, Social, SocialKind } from './types';

const profile = activeClinic;

export const CLINIC = {
  ...profile.clinic,
  phoneHref: `tel:${profile.clinic.phoneDigits}`,
};

export const HERO = profile.hero;
export const REASONS = profile.reasons;
export const FOUNDER = profile.founder;
export const SERVICES = profile.services;
export const DOCTORS = profile.doctors;

export type NavItem = {
  label: string;
  href: string;
  badge?: number;
  children?: { label: string; href: string }[];
};

export const NAV: NavItem[] = [
  {
    label: 'Услуги',
    href: '#services',
    children: [
      { label: SERVICES.treatment.title, href: '#services' },
      { label: SERVICES.implants.title, href: '#services' },
      { label: SERVICES.prosthetics.title, href: '#services' },
      { label: SERVICES.featured.title, href: '#services' },
      { label: 'Все услуги', href: '#services' },
    ],
  },
  { label: 'Врачи', href: '#doctors' },
  { label: 'Акции', href: '#appointment', badge: CLINIC.promotionsCount ?? undefined },
  { label: 'Цены', href: '#services' },
  { label: 'Кейсы', href: '#why' },
  {
    label: 'О клинике',
    href: '#why',
    children: [
      { label: 'Почему мы', href: '#why' },
      ...(FOUNDER ? [{ label: 'Обращение основателя', href: '#founder' }] : []),
      { label: 'Контакты', href: '#contacts' },
    ],
  },
  { label: 'Пациентам', href: '#contacts' },
];

export const FOOTER_NAV = ['Услуги', 'Врачи', 'Акции', 'Цены', 'О клинике', 'Пациентам'].map((label) => ({
  label,
  href: NAV.find((n) => n.label === label)?.href ?? '#top',
}));
