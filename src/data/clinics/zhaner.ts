/**
 * Zhan Er, Астана. Questionnaire: clinics/zhaner.md
 * Sources: 2GIS, zhaner.kz, Instagram @zhaner.astana, medelement.com (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const zhaner: ClinicProfile = {
  id: 'zhaner',

  clinic: {
    name: 'Zhan Er',
    nameLines: ['Zhan Er', 'стоматология'],
    tagline: ['Взрослая и детская', 'стоматология в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'пр. Улы Дала, 35А', // НП 14, район Нура
    addressFull: 'Астана, пр. Улы Дала, 35А',
    phone: '+7 707 414 20 24', // [ПОДТВЕРДИТЬ] в картах также +7 777 414 20 24
    phoneDigits: '+77074142024',
    hours: 'Пн–Вс 10:00–19:00',
    hoursLong: 'Ежедневно с 10:00 до 19:00',
    email: null,
    company: '© Стоматология Zhan Er', // [ПОДТВЕРДИТЬ] юрлицо
    promo: 'Бесплатная консультация', // 2GIS; [ПОДТВЕРДИТЬ] актуально ли
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001072660818',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/zhaner.astana/' },
      { kind: 'whatsapp', url: 'https://wa.me/77074142024' }, // [ПОДТВЕРДИТЬ] есть ли WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Имплантация, ортодонтия, терапия и хирургия. КТ-диагностика и лечение под седацией',
    cards: [['КТ и ОПТГ', 'в клинике'], ['Детская', 'стоматология'], ['Имплантация'], ['Лазерная', 'стоматология'], ['Ортопедия', 'и гнатология']],
  },

  reasons: [
    {
      key: 'diagnostics',
      title: ['КТ в своей', 'клинике'],
      text: 'КТ зубов, ОПТГ и прицельные снимки делаем на месте, без поездок в другой центр.',
    },
    {
      key: 'free-consult',
      title: ['Бесплатная', 'консультация'],
      text: 'Первичная консультация бесплатна: осматриваем и объясняем план лечения.', // [ПОДТВЕРДИТЬ] условия
    },
    {
      key: 'access',
      title: ['Удобно', 'добраться'],
      text: 'Пандус и парковка у клиники, оплата наличными, картой и по QR-коду.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] основатель неизвестен — секция скрыта

  services: {
    treatment: { title: 'Лечение зубов', items: ['Терапия', 'Пародонтология', 'Лечение под седацией'] },
    featured: {
      title: 'Консультация',
      description: 'Осмотр и план лечения у стоматолога',
      price: 'Бесплатно', // 2GIS; [ПОДТВЕРДИТЬ]
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['Имплантация зубов', 'КТ перед операцией'] },
    prosthetics: { title: 'Ортопедия', items: ['Протезирование зубов', 'Гнатология', 'Ортодонтия'] },
    popular: [
      'Имплантация зубов',
      'КТ зубов',
      'Ортодонтия',
      'Детская стоматология',
      'Лечение под седацией',
      'Лазерная стоматология',
      'Пародонтология',
      'Неотложная помощь',
    ],
  },

  doctors: placeholderDoctors(16),
};
