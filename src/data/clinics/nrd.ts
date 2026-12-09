/**
 * NRD Clinic, Астана. Questionnaire: clinics/nrd.md
 * Sources: 2GIS, Instagram @nrd_astana, Yandex Maps prices, nrd-clinic.103.kz (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 *   [ЧЕРНОВИК]    — drafted copy; approve before publishing.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const nrd: ClinicProfile = {
  id: 'nrd',

  clinic: {
    name: 'NRD Clinic',
    nameLines: ['NRD Clinic', 'стоматология'],
    tagline: ['Взрослая и детская', 'стоматология в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'пр. Улы Дала, 35', // ЖК Galamat Park
    addressFull: 'Астана, пр. Улы Дала, 35',
    phone: '+7 700 350 20 51', // второй номер: +7 700 350 20 52
    phoneDigits: '+77003502051',
    hours: 'Ежедневно до 02:00', // [ПОДТВЕРДИТЬ] Пн–Сб 09:00–02:00, Вс 10:00–02:00
    hoursLong: 'Пн–Сб 9:00–2:00, Вс 10:00–2:00',
    email: null,
    company: '© NRD Clinic', // [ПОДТВЕРДИТЬ] юрлицо
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001118586383',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/nrd_astana/' },
      { kind: 'whatsapp', url: 'https://wa.me/77003502051' }, // [ПОДТВЕРДИТЬ] есть ли WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Лечение взрослых и детей, лечение во сне, хирургия и ортодонтия. Работаем до 2 часов ночи',
    cards: [['Лечение', 'кариеса'], ['Детская', 'стоматология'], ['Хирургия', 'и ортодонтия'], ['Лечение', 'во сне'], ['Профессиональная', 'гигиена']],
  },

  reasons: [
    {
      key: 'kids',
      title: ['Взрослым', 'и детям'],
      text: 'Лечим постоянные и молочные зубы: терапия, хирургия и ортодонтия в одной клинике.',
    },
    {
      key: 'sedation',
      title: ['Лечение', 'во сне'],
      text: 'Седация для взрослых и детей, которым тяжело даётся лечение в кресле.',
    },
    {
      key: 'late',
      title: ['Работаем', 'до 02:00'],
      text: 'Приём каждый день до двух часов ночи, есть неотложная помощь и прицельные снимки.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] основатель неизвестен — секция скрыта

  services: {
    treatment: { title: 'Лечение зубов', items: ['Лечение кариеса', 'Лечение молочных зубов', 'Профессиональная гигиена'] },
    featured: {
      title: 'Чистка зубов',
      description: 'Профессиональная гигиена полости рта',
      price: 'от 26 100 ₸', // Яндекс Карты, прайс
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Хирургия', items: ['Удаление зубов', 'Неотложная помощь'] },
    prosthetics: {
      title: 'Ортодонтия',
      items: ['Ортодонтия для взрослых', 'Ортодонтия для детей', 'Брекет-системы'], // [ПОДТВЕРДИТЬ] брекеты
    },
    popular: [
      'Лечение кариеса',
      'Лечение молочных зубов',
      'Профессиональная гигиена',
      'Лечение во сне',
      'Детская стоматология',
      'Хирургия',
      'Ортодонтия',
      'Прицельные снимки',
    ],
  },

  doctors: placeholderDoctors(16),
};
