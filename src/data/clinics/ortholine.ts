/**
 * OrthoLine, Астана (пр. Кабанбай батыра). Questionnaire: clinics/ortholine.md
 * Not Ortholiner.clinic (ул. Тараса Шевченко, 10/1) — a separate project with aligner production.
 * Sources: 2GIS, clinica.kz, Yandex Maps, ooon.ai (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const ortholine: ClinicProfile = {
  id: 'ortholine',

  clinic: {
    name: 'OrthoLine',
    nameLines: ['OrthoLine', 'стоматология'],
    tagline: ['Ортодонтия', 'и ортопедия в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'Кабанбай батыра, 58А',
    addressFull: 'Астана, Кабанбай батыра, 58А, корп. 1', // НП 11
    phone: '+7 700 348 17 27',
    phoneDigits: '+77003481727',
    hours: 'Пн–Вс 11:00–20:00',
    hoursLong: 'Ежедневно с 11:00 до 20:00',
    email: null,
    company: '© Стоматология OrthoLine', // [ПОДТВЕРДИТЬ] юрлицо
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001103065088',
    socials: [
      { kind: 'whatsapp', url: 'https://wa.me/77003481727' }, // [ПОДТВЕРДИТЬ] Instagram и WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Ортодонтия для взрослых, протезирование, гнатология и имплантация. Ежедневно с 11:00',
    cards: [['Прицельный', 'снимок'], ['Брекеты', 'взрослым'], ['Имплантация'], ['Гнатология'], ['Протезирование']],
  },

  reasons: [
    {
      key: 'adults',
      title: ['Ортодонтия', 'для взрослых'],
      text: 'Исправляем прикус у взрослых. В клинике работают ортодонт, ортопед и гнатолог.',
    },
    {
      key: 'tmj',
      title: ['Гнатолог', 'в клинике'],
      text: 'Гнатолог оценивает работу челюстного сустава перед лечением прикуса.', // [ПОДТВЕРДИТЬ]
    },
    {
      key: 'daily',
      title: ['Каждый день', 'с 11:00'],
      text: 'Приём ежедневно с 11:00 до 20:00 на проспекте Кабанбай батыра, 58А.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] основатель неизвестен — секция скрыта

  services: {
    treatment: { title: 'Ортодонтия', items: ['Брекеты', 'Элайнеры', 'Исправление прикуса'] }, // [ПОДТВЕРДИТЬ] элайнеры
    featured: {
      title: 'Консультация',
      description: 'Осмотр у ортодонта и план лечения',
      price: null, // [ПОДТВЕРДИТЬ]
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['Имплантация зубов', 'Прицельный снимок'] },
    prosthetics: { title: 'Ортопедия', items: ['Коронки', 'Протезирование', 'Гнатология'] }, // [ПОДТВЕРДИТЬ] коронки
    popular: [
      'Ортодонтия для взрослых',
      'Брекеты',
      'Исправление прикуса',
      'Протезирование',
      'Гнатология',
      'Имплантация зубов',
      'Прицельный снимок',
      'Консультация ортодонта',
    ],
  },

  doctors: placeholderDoctors(16),
};
