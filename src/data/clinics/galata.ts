/**
 * Galata Dent, Астана. Questionnaire: clinics/galata.md
 * Sources: 2GIS, Yandex Maps, clinica.kz, Instagram @galata_dent_astana, ooon.ai (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const galata: ClinicProfile = {
  id: 'galata',

  clinic: {
    name: 'Galata Dent',
    nameLines: ['Galata Dent', 'стоматология'],
    tagline: ['Имплантация и виниры', 'в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'ул. Толе би, 18',
    addressFull: 'Астана, ул. Толе би, 18',
    phone: '+7 702 612 18 19', // второй номер: +7 778 679 88 89
    phoneDigits: '+77026121819',
    hours: 'Пн–Пт 10:00–19:00', // Сб 10:00–17:00, Вс выходной; [ПОДТВЕРДИТЬ]
    hoursLong: 'Пн–Пт 10:00–19:00, Сб до 17:00',
    email: null,
    company: '© Galata Dent', // [ПОДТВЕРДИТЬ] юрлицо
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001098535097',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/galata_dent_astana/' },
      { kind: 'whatsapp', url: 'https://wa.me/77026121819' }, // [ПОДТВЕРДИТЬ] есть ли WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Имплантация All-on-4 и All-on-6, виниры, эстетическая реставрация и лечение зубов',
    cards: [['Лечение', 'зубов'], ['All-on-4', 'All-on-6'], ['Имплантация'], ['Виниры'], ['Эстетическая', 'реставрация']],
  },

  reasons: [
    {
      key: 'full-arch',
      title: ['Полная', 'имплантация'],
      text: 'Протоколы All-on-4 и All-on-6 для восстановления всех зубов челюсти.',
    },
    {
      key: 'aesthetics',
      title: ['Виниры', 'и эстетика'],
      text: 'Виниры и эстетическая реставрация, чтобы изменить форму и цвет зубов.',
    },
    {
      key: 'all-in-one',
      title: ['Всё в одной клинике'],
      text: 'Лечение, имплантация и эстетика зубов — на улице Толе би, 18.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] основатель неизвестен — секция скрыта

  services: {
    treatment: {
      title: 'Лечение зубов',
      items: ['Лечение кариеса', 'Лечение каналов', 'Профессиональная гигиена'], // [ПОДТВЕРДИТЬ]
    },
    featured: {
      title: 'Консультация',
      description: 'Осмотр и план лечения у стоматолога',
      price: null, // [ПОДТВЕРДИТЬ]
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['All-on-4', 'All-on-6'] },
    prosthetics: { title: 'Эстетика', items: ['Виниры', 'Эстетическая реставрация', 'Коронки'] }, // [ПОДТВЕРДИТЬ] коронки
    popular: [
      'Имплантация зубов',
      'All-on-4',
      'All-on-6',
      'Виниры',
      'Эстетическая реставрация',
      'Лечение зубов',
      'Удаление зубов', // [ПОДТВЕРДИТЬ]
      'Консультация стоматолога',
    ],
  },

  doctors: placeholderDoctors(16),
};
