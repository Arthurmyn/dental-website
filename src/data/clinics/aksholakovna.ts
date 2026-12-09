/**
 * Dr. Aksholakovna, Астана (два филиала). Questionnaire: clinics/aksholakovna.md
 * Sources: 2GIS (branches), clinica.kz, doq.kz, modern-dental.103.kz, 32top.kz, aksholakovna.kz (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const aksholakovna: ClinicProfile = {
  id: 'aksholakovna',

  clinic: {
    name: 'Dr. Aksholakovna',
    nameLines: ['Aksholakovna', 'стоматология'],
    tagline: ['Имплантация и терапия', 'два филиала в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'пр. Улы Дала, 54', // второй филиал: ул. Сафуана Шаймерденова, 8
    addressFull: 'Астана, пр. Улы Дала, 54',
    phone: '+7 775 719 07 71', // [ПОДТВЕРДИТЬ] номер филиала на Улы Дала по справочникам
    phoneDigits: '+77757190771',
    hours: 'Запись по телефону', // [ПОДТВЕРДИТЬ] часы работы неизвестны
    hoursLong: 'Часы уточняйте по телефону',
    email: null,
    company: '© Стоматология Dr. Aksholakovna', // [ПОДТВЕРДИТЬ] юрлицо
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/branches/70000001032307435', // список обоих филиалов
    socials: [
      { kind: 'whatsapp', url: 'https://wa.me/77757190771' }, // [ПОДТВЕРДИТЬ] Instagram и WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Имплантация All-on-4 и All-on-6, хирургия, лечение под микроскопом и КТ-диагностика',
    cards: [['КТ и ОПТГ', 'в клинике'], ['All-on-4', 'All-on-6'], ['Имплантация'], ['Лечение под', 'микроскопом'], ['Протезирование']],
  },

  reasons: [
    {
      key: 'full-arch',
      title: ['All-on-4', 'и All-on-6'],
      text: 'Полная имплантация челюсти, синус-лифтинг и сложное удаление зубов.',
    },
    {
      key: 'microscope',
      title: ['Лечение под', 'микроскопом'],
      text: 'Лечим зубы под микроскопом, а КТ и ОПТГ делаем на месте, в клинике.', // [ПОДТВЕРДИТЬ]
    },
    {
      key: 'branches',
      title: ['Два филиала', 'в Астане'],
      text: 'Улы Дала, 54 и Шаймерденова, 8. У второго филиала есть бесплатная парковка.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] имя доктора Акшолаковны неизвестно — секция скрыта

  services: {
    treatment: { title: 'Лечение зубов', items: ['Лечение под микроскопом', 'Детская стоматология', 'Пародонтология'] },
    featured: {
      title: 'КТ зубов',
      description: 'Компьютерная томография в клинике',
      price: null, // [ПОДТВЕРДИТЬ]
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['All-on-4 и All-on-6', 'Синус-лифтинг'] },
    prosthetics: { title: 'Ортопедия', items: ['Протезирование', 'Ортодонтия', 'Сложное удаление зубов'] }, // [ПОДТВЕРДИТЬ]
    popular: [
      'Имплантация зубов',
      'All-on-4 и All-on-6',
      'Синус-лифтинг',
      'Сложное удаление зубов',
      'Лечение под микроскопом',
      'Детская стоматология',
      'КТ зубов',
      'Ортодонтия',
    ],
  },

  doctors: placeholderDoctors(16), // [ПОДТВЕРДИТЬ] список врачей на 32top.kz
};
