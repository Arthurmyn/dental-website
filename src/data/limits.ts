/**
 * Character limits of the layout (the same numbers as in clinics/_ШАБЛОН.md).
 * Text over a limit wraps onto an extra line and breaks the composition.
 */
import type { ClinicProfile, Lines } from './types';

type Check = [label: string, value: string | null | undefined, max: number];

const lines = (label: string, value: Lines | readonly string[], max: number): Check[] =>
  value.map((line, i) => [`${label}, строка ${i + 1}`, line, max]);

/** Returns a human-readable message for every field over its limit; empty when the profile fits. */
export function limitViolations(profile: ClinicProfile): string[] {
  const { clinic, hero, reasons, founder, services } = profile;
  const checks: Check[] = [
    ...lines('Название в шапке', clinic.nameLines, 13),
    ...lines('Подпись у логотипа', clinic.tagline, 24),
    ['Город с предлогом', clinic.cityIn, 14],
    ['Короткий адрес', clinic.address, 20],
    ['Полный адрес', clinic.addressFull, 40],
    ['Часы, коротко', clinic.hours, 20],
    ['Часы, полностью', clinic.hoursLong, 30],
    ['Юрлицо', clinic.company, 40],
    ['Акция', clinic.promo, 30],
    ['Заголовок первого экрана', hero.titleStart, 25],
    // Two lines at 1440 px: 91 characters fit, 100 already wrap onto a third line.
    ['Текст первого экрана', hero.lead, 91],
    ...hero.cards.flatMap((card, i) => lines(`Карточка ${i + 1}`, card, i % 2 === 0 ? 16 : 12)),
    // A one-line reason title wraps onto two lines by itself, so it may be twice as long.
    ...reasons.flatMap((r, i) => [
      ...lines(`Причина ${i + 1}, заголовок`, r.title, r.title.length === 1 ? 24 : 13),
      [`Причина ${i + 1}, текст`, r.text, 90] as Check,
    ]),
    ['Основатель, должность', founder?.role, 70],
    ['Обращение основателя', founder?.quote, 280],
    ...[services.treatment, services.prosthetics].flatMap((block) => lines(`Услуги «${block.title}»`, block.items, 28)),
    // The dark implants card is the narrowest column.
    ...lines(`Услуги «${services.implants.title}»`, services.implants.items, 20),
    ['Тёмная карточка, заголовок', services.featured.title, 14],
    ['Тёмная карточка, описание', services.featured.description, 40],
    ...lines('Популярная услуга', services.popular, 26),
  ];

  const violations = checks
    .filter(([, value, max]) => value != null && value.length > max)
    .map(([label, value, max]) => `${label}: ${value!.length} > ${max} — «${value}»`);
  if (founder && founder.quote.length < 200) {
    violations.push(`Обращение основателя: ${founder.quote.length} < 200, рекомендуется 200–280`);
  }
  return violations;
}
