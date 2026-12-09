/**
 * Dzen Dental Clinic, Астана. Questionnaire: clinics/dzen.md
 * Sources: Yandex Maps, 2GIS, doctime.kz, ydoc.kz, Instagram @dzendentalclinic (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const dzen: ClinicProfile = {
  id: 'dzen',

  clinic: {
    name: 'Dzen Dental',
    nameLines: ['Dzen Dental', 'стоматология'],
    tagline: ['Стоматология', 'для взрослых и детей'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'пр. Туран, 50/4', // район Нура
    addressFull: 'Астана, пр. Туран, 50/4',
    phone: '+7 778 239 66 07',
    phoneDigits: '+77782396607',
    hours: 'Пн–Пт 10:00–20:00', // [ПОДТВЕРДИТЬ] по каталогам; Сб 10:00–17:00
    hoursLong: 'Пн–Пт 10:00–20:00, Сб до 17:00',
    email: null,
    company: '© Dzen Dental Clinic', // [ПОДТВЕРДИТЬ] юрлицо
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001095710167',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/dzendentalclinic/' },
      { kind: 'whatsapp', url: 'https://wa.me/77782396607' }, // [ПОДТВЕРДИТЬ] есть ли WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Лечение взрослых и детей от 6 лет, имплантация, брекеты и эстетическая стоматология',
    cards: [['Лечение', 'зубов и дёсен'], ['Брекеты', 'и прикус'], ['Имплантация'], ['Детям', 'от 6 лет'], ['Эстетическая', 'стоматология']],
  },

  reasons: [
    {
      key: 'family',
      title: ['Взрослым', 'и детям'],
      text: 'Принимаем взрослых и детей с 6 лет: лечение, профилактика и исправление прикуса.',
    },
    {
      key: 'aesthetics',
      title: ['Эстетика', 'улыбки'],
      text: 'Восстанавливаем форму и цвет зубов с помощью эстетической реставрации.', // [ПОДТВЕРДИТЬ] методы
    },
    {
      key: 'all-in-one',
      title: ['Всё в одной клинике'],
      text: 'Лечение, имплантация и брекеты — на проспекте Туран, 50/4, в районе Нура.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] основатель неизвестен — секция скрыта

  services: {
    treatment: { title: 'Лечение зубов', items: ['Лечение кариеса', 'Лечение дёсен', 'Восстановление зубов'] },
    featured: {
      title: 'Консультация',
      description: 'Осмотр и план лечения у стоматолога',
      price: null, // [ПОДТВЕРДИТЬ]
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['Имплантация зубов', 'Коронки на импланты'] }, // [ПОДТВЕРДИТЬ]
    prosthetics: { title: 'Ортодонтия', items: ['Брекеты', 'Коррекция прикуса', 'Детская ортодонтия'] }, // [ПОДТВЕРДИТЬ]
    popular: [
      'Лечение зубов',
      'Лечение дёсен',
      'Имплантация зубов',
      'Брекеты',
      'Коррекция прикуса',
      'Эстетическая стоматология',
      'Детская стоматология',
      'Восстановление зубов',
    ],
  },

  doctors: placeholderDoctors(16),
};
