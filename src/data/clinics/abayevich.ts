/**
 * Dr. Abayevich, Астана. Questionnaire: clinics/abayevich.md
 * Sources: 2GIS, Instagram @dr_abayevich, 32top.kz, ydoc.kz, Yandex Maps prices (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 *   [ЧЕРНОВИК]    — drafted copy; approve before publishing.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const abayevich: ClinicProfile = {
  id: 'abayevich',

  clinic: {
    name: 'Dr. Abayevich',
    nameLines: ['Dr. Abayevich', 'стоматология'], // 13 символов: проверено на вёрстке
    tagline: ['Имплантация', 'и хирургия в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'пр. Мангилик Ел, 42', // основной филиал
    addressFull: 'Астана, пр. Мангилик Ел, 42',
    phone: '+7 700 647 23 76',
    phoneDigits: '+77006472376',
    hours: 'Пн–Вс 09:00–20:00',
    hoursLong: 'Ежедневно с 09:00 до 20:00',
    email: null,
    company: '© Стоматология Dr. Abayevich', // [ПОДТВЕРДИТЬ] юрлицо
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001090485967',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/dr_abayevich/' }, // есть ещё @dr.abayevich_dental_clinic
      { kind: 'whatsapp', url: 'https://wa.me/77006472376' }, // [ПОДТВЕРДИТЬ] есть ли WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Имплантация и All-on-4, челюстно-лицевая хирургия, протезирование и лечение зубов',
    cards: [['Лечение', 'зубов и дёсен'], ['Синус-', 'лифтинг'], ['Имплантация', 'All-on-4'], ['Брекеты', 'и элайнеры'], ['Протезирование']],
  },

  reasons: [
    {
      key: 'surgeon',
      title: ['Хирург-', 'имплантолог'],
      text: 'Имплантацию и сложные операции ведёт челюстно-лицевой хирург Дияс Мусабеков.',
    },
    {
      key: 'full-arch',
      title: ['Полная', 'имплантация'],
      text: 'Одномоментная имплантация и All-on-4, синус-лифтинг и костная пластика.',
    },
    {
      key: 'branches',
      title: ['Три филиала', 'в Астане'], // [ПОДТВЕРДИТЬ] филиалы
      text: 'Мангилик Ел, 42, Туран, 57/3 и Бухар жырау, 30/1. Ежедневно с 9:00 до 20:00.',
    },
  ],

  founder: {
    name: 'Дияс Мусабеков', // Мусабеков Дияс Абаевич
    role: 'Руководитель клиники, челюстно-лицевой хирург-имплантолог',
    // [ЧЕРНОВИК] согласовать с доктором до публикации
    quote:
      'Имплантация начинается не с операции, а с диагностики. Сначала мы смотрим снимки и состояние кости, затем предлагаем варианты — от одного импланта до All-on-4 — и заранее называем стоимость каждого этапа.',
    fullTextUrl: null,
  },

  services: {
    treatment: { title: 'Лечение зубов', items: ['Лечение кариеса', 'Лечение дёсен', 'Детская стоматология'] },
    featured: {
      title: 'Удаление зуба',
      description: 'Простое удаление у хирурга',
      price: 'от 8 000 ₸', // Яндекс Карты, прайс
      priceFallback: 'Запись по телефону',
    },
    // также одномоментная имплантация (в «Почему выбирают нас»)
    implants: { title: 'Имплантация', items: ['All-on-4', 'Синус-лифтинг'] },
    prosthetics: {
      title: 'Протезирование',
      items: ['Коронки', 'Протезы на имплантах', 'Восстановление зубов'], // [ПОДТВЕРДИТЬ] виды
    },
    popular: [
      'Имплантация зубов',
      'All-on-4',
      'Синус-лифтинг',
      'Костная пластика',
      'Удаление зубов',
      'Брекеты и элайнеры',
      'Лечение дёсен',
      'Детская стоматология',
    ],
  },

  doctors: [
    { id: 'musabekov', name: 'Мусабеков Дияс Абаевич', role: 'Челюстно-лицевой хирург, имплантолог' },
    ...placeholderDoctors(15, 2), // [ПОДТВЕРДИТЬ] список врачей на 32top.kz
  ],
};
