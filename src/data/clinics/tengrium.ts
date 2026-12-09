/**
 * Tengrium Dental Clinic, Астана. Questionnaire: clinics/tengrium.md
 * Sources: 2GIS (incl. reviews), Instagram @tengriumdentalclinic, medelement.com, clinica.kz,
 * ba.prg.kz (ТОО TENGRIUM DENTAL) (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const tengrium: ClinicProfile = {
  id: 'tengrium',

  clinic: {
    name: 'Tengrium',
    nameLines: ['Tengrium', 'стоматология'],
    tagline: ['Стоматологическая', 'клиника в Астане'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'Мухамедханова, 15', // [ПОДТВЕРДИТЬ] в источниках также пр. Туран, 50/2
    addressFull: 'Астана, ул. Кайыма Мухамедханова, 15',
    phone: '+7 775 735 64 24', // второй номер: +7 708 528 60 98
    phoneDigits: '+77757356424',
    hours: 'Пн–Вс 10:00–20:00', // [ПОДТВЕРДИТЬ] по справочникам
    hoursLong: 'Ежедневно с 10:00 до 20:00',
    email: null,
    company: '© ТОО «Tengrium Dental»',
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.kz/astana/firm/70000001092445089',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/tengriumdentalclinic/' },
      { kind: 'whatsapp', url: 'https://wa.me/77757356424' }, // [ПОДТВЕРДИТЬ] есть ли WhatsApp
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Лечение кариеса и пульпита, брекеты, подготовка к имплантации и приём детей',
    cards: [['Лечение', 'пульпита'], ['Брекеты'], ['Имплантация'], ['Детский', 'приём'], ['Безболезненное', 'лечение']],
  },

  // Reasons 1–2 restate what patients write in 2GIS reviews.
  reasons: [
    {
      key: 'painless',
      title: ['Лечение', 'без боли'],
      text: 'В отзывах на 2ГИС пациенты чаще всего отмечают, что лечение прошло безболезненно.',
    },
    {
      key: 'staff',
      title: ['Внимательный', 'персонал'],
      text: 'Пациенты отмечают внимательных врачей и администраторов и комфорт на приёме.',
    },
    {
      key: 'location',
      title: ['Рядом с', 'Астана Ареной'],
      text: 'Улица Кайыма Мухамедханова, 15, рядом с «Астана Ареной». Приём по записи.',
    },
  ],

  founder: null, // [ПОДТВЕРДИТЬ] основатель неизвестен — секция скрыта

  services: {
    treatment: {
      title: 'Лечение зубов',
      items: ['Лечение кариеса', 'Лечение пульпита', 'Профессиональная гигиена'], // [ПОДТВЕРДИТЬ] гигиена
    },
    featured: {
      title: 'Консультация',
      description: 'Осмотр и план лечения у стоматолога',
      price: null, // [ПОДТВЕРДИТЬ]
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['Подготовка', 'Установка импланта'] },
    prosthetics: { title: 'Ортодонтия', items: ['Брекеты', 'Исправление прикуса', 'Детская ортодонтия'] }, // [ПОДТВЕРДИТЬ]
    popular: [
      'Лечение кариеса',
      'Лечение пульпита',
      'Брекеты',
      'Имплантация зубов',
      'Детская стоматология',
      'Профессиональная гигиена',
      'Удаление зубов',
      'Консультация стоматолога',
    ],
  },

  doctors: placeholderDoctors(16),
};
