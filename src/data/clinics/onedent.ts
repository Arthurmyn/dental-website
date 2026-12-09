/**
 * One Dent, Астана — филиал на пр. Улы Дала, 58/1 (2GIS firm 70000001114348393).
 * One Dent is a network (Астана, Шымкент, Тараз). Questionnaire: clinics/onedent.md
 * Sources: onedent.kz, one-dent.kz (контакты, «О клинике»), 2GIS (collected 2026-12).
 *
 *   [ПОДТВЕРДИТЬ] — weak source or default; confirm with the clinic.
 *   [ЧЕРНОВИК]    — drafted copy; approve before publishing.
 */
import type { ClinicProfile } from '../types';
import { placeholderDoctors } from './shared';

export const onedent: ClinicProfile = {
  id: 'onedent',

  clinic: {
    name: 'One Dent',
    nameLines: ['One Dent', 'стоматология'],
    tagline: ['Стоматология', 'для всей семьи'],
    city: 'Астана',
    cityIn: 'в Астане',
    address: 'пр. Улы Дала, 58/1',
    addressFull: 'Астана, пр. Улы Дала, 58/1',
    phone: '+7 778 658 02 76', // [ПОДТВЕРДИТЬ] общий номер с onedent.kz, не номер филиала
    phoneDigits: '+77786580276',
    hours: 'Пн–Вс 10:00–20:00', // [ПОДТВЕРДИТЬ] onedent.kz; у других филиалов Пн–Сб
    hoursLong: 'Ежедневно с 10:00 до 20:00',
    email: null, // на сайте только pr@onedent.kz для PR
    company: '© ТОО «ODC»', // [ПОДТВЕРДИТЬ] юрлицо с one-dent.kz (Шымкент)
    promo: null,
    promotionsCount: null,
    since: null, // [ПОДТВЕРДИТЬ] на сайтах «2005» и «2021» расходятся
    mapUrl: 'https://2gis.kz/astana/firm/70000001114348393',
    socials: [
      { kind: 'instagram', url: 'https://www.instagram.com/onedent.kz/' },
      { kind: 'whatsapp', url: 'https://wa.me/77786580276' }, // onedent.kz
    ],
    logo: null,
  },

  hero: {
    titleStart: 'Экспертная стоматология',
    lead: 'Лечение взрослых и детей, имплантация All-on-4, брекеты и лечение во сне. Филиалы по Астане',
    cards: [['Диагностика', 'и профилактика'], ['Детская', 'стоматология'], ['Имплантация', 'All-on-4'], ['Лечение', 'во сне'], ['Протезирование']],
  },

  // Reasons 1–2 restate the clinic's own copy on onedent.kz (translated from Kazakh).
  reasons: [
    {
      key: 'plan',
      title: ['Единый план', 'лечения'],
      text: 'Каждый этап лечения идёт по одному продуманному плану.',
    },
    {
      key: 'no-extra',
      title: ['Без лишнего', 'лечения'],
      text: 'Опираемся на тщательную диагностику и не назначаем лечение, которое не нужно.',
    },
    {
      key: 'network',
      title: ['Сеть клиник', 'One Dent'],
      text: 'Филиалы в Астане, Шымкенте и Таразе — можно лечиться в ближайшем.',
    },
  ],

  founder: {
    name: 'Ернур Кайратович', // фамилия на сайтах не указана
    role: 'Основатель сети стоматологических клиник One Dent',
    // [ЧЕРНОВИК] по мотивам обращения основателя на one-dent.kz; согласовать до публикации
    quote:
      'Мы стремимся не просто лечить зубы, а выстраивать доверие. Для этого нужны профессиональные врачи, честный разговор о плане и стоимости лечения и забота о пациенте на каждом приёме — в каждом филиале One Dent.',
    fullTextUrl: 'https://one-dent.kz/o-klinike-one-dent/',
  },

  services: {
    treatment: { title: 'Лечение зубов', items: ['Лечение кариеса', 'Лечение дёсен', 'Лечение зубов у детей'] },
    featured: {
      title: 'Лечение во сне',
      description: 'Закись азота и наркоз для детей',
      price: null, // [ПОДТВЕРДИТЬ] цены на onedent.kz/price не прочитались
      priceFallback: 'Запись по телефону',
    },
    // также DIO, IZEN, AnyOne, Neo Dent (one-dent.kz)
    implants: { title: 'Имплантация', items: ['All-on-4 и All-on-6', 'Импланты Straumann'] },
    prosthetics: { title: 'Протезирование', items: ['Виниры', 'Коронки на импланты', 'Мостовидные протезы'] },
    popular: [
      'Имплантация All-on-4',
      'Брекеты',
      'Ортодонтия',
      'Детская стоматология',
      'Лечение во сне',
      'Удаление зубов',
      'Гнатология (ВНЧС)',
      'Протезирование',
    ],
  },

  doctors: placeholderDoctors(16), // врачи на one-dent.kz — Шымкент и Тараз, не Астана
};
