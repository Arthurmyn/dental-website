/**
 * Neutral demo profile with no real clinic data.
 * Use it to show the design to a clinic before their details are filled in.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const demo: ClinicProfile = {
  id: 'demo',

  clinic: {
    name: 'Название клиники',
    nameLines: ['Название', 'клиники'],
    tagline: ['Стоматологическая', 'клиника'],
    city: 'Город',
    cityIn: 'в вашем городе',
    address: 'ул. Примерная, 1',
    addressFull: 'Город, ул. Примерная, 1',
    phone: '+7 000 000 00 00',
    phoneDigits: '+70000000000',
    hours: 'Пн–Сб 9:00–20:00',
    hoursLong: 'Пн–Сб с 9:00 до 20:00',
    email: null,
    company: '© Название клиники',
    promo: null,
    promotionsCount: null,
    since: null,
    mapUrl: 'https://2gis.ru/',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/' },
      { kind: 'whatsapp', url: 'https://wa.me/' },
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Лечение, имплантация, протезирование, брекеты и отбеливание. Опытные врачи и современное оборудование',
    cards: [['Лечение', 'и профилактика'], ['Брекеты', 'и элайнеры'], ['Имплантация'], ['Отбеливание', 'зубов'], ['Протезирование']],
  },

  reasons: [
    { key: 'team', title: ['Врачи одной', 'команды'], text: 'В сложных случаях врачи разных специальностей вместе составляют план лечения.' },
    { key: 'plan', title: ['Понятный', 'план лечения'], text: 'На консультации врач объясняет, что нужно лечить, сколько это займёт и сколько стоит.' },
    { key: 'all-in-one', title: ['Всё в одной клинике'], text: 'Лечение, протезирование, имплантация, брекеты и отбеливание — в одном месте.' },
  ],

  founder: {
    name: 'Имя Фамилия',
    role: 'Основатель клиники, главный врач',
    quote:
      'Перед лечением пациент должен понимать, что происходит с его зубами и какие есть варианты. На консультации мы объясняем план и стоимость лечения, а если лечение не нужно, говорим об этом прямо.',
    fullTextUrl: null,
  },

  services: {
    treatment: { title: 'Лечение зубов', items: ['Лечение кариеса', 'Лечение каналов', 'Профилактика и гигиена'] },
    featured: {
      title: 'Консультация',
      description: 'Осмотр и план лечения у стоматолога',
      price: null,
      priceFallback: 'Запись по телефону',
    },
    implants: { title: 'Имплантация', items: ['Импланты премиум-класса', 'Импланты эконом-класса'] },
    prosthetics: { title: 'Протезирование', items: ['Металлокерамические коронки', 'Циркониевые коронки', 'Съёмные протезы'] },
    popular: [
      'Профессиональная гигиена',
      'Брекеты и элайнеры',
      'Удаление зубов',
      'Имплантация зубов',
      'Протезирование',
      'Отбеливание зубов',
      'Детская стоматология',
      'Лечение и профилактика',
    ],
  },

  doctors: placeholderDoctors(16),
};
