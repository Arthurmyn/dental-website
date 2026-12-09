/**
 * Everything that changes from one clinic to another.
 * One clinic = one file in ./clinics/ that exports a `ClinicProfile`.
 * The fields mirror the questionnaire in clinics/_ШАБЛОН.md.
 */

/** One or two lines of text; the layout is designed for at most two. */
export type Lines = readonly [string] | readonly [string, string];

export type SocialKind = 'instagram' | 'whatsapp' | 'telegram' | 'vk';

export type Social = { kind: SocialKind; url: string };

export type Doctor = { id: string; name: string; role?: string; photo?: string };

export type ClinicProfile = {
  /** Short latin id, also used for the git tag `clinic/<id>`. */
  id: string;

  clinic: {
    name: string;
    /** Name in the header logo block, split into two short lines. */
    nameLines: readonly [string, string];
    /** Grey two-line caption next to the logo. */
    tagline: readonly [string, string];
    city: string;
    /** City in the prepositional case: «в Астане», «в Москве». */
    cityIn: string;
    /** Short address for the header: «пр. Туран, 52». */
    address: string;
    /** Full address: «Астана, пр. Туран, 52». */
    addressFull: string;
    phone: string;
    /** Digits only with country code: '+77004349065'. */
    phoneDigits: string;
    /** Short hours for the header: «Пн–Сб 10:00–19:00». */
    hours: string;
    /** Long hours for the footer: «Пн–Сб с 10:00 до 19:00». */
    hoursLong: string;
    email: string | null;
    /** Footer copyright line: «© ТОО «…»». */
    company: string;
    /** Header promo line next to the menu, e.g. «Имплантация от 150 000 ₸»; hidden when null. */
    promo: string | null;
    /** Number on the «Акции» menu item; hidden when null. */
    promotionsCount: number | null;
    /** Founding year; «Лечим в … с N года» shows the second line only when set. */
    since: number | null;
    /** Link for the address and «Построить маршрут» (2GIS, Yandex or Google Maps). */
    mapUrl: string;
    /** Up to three social links, shown in the footer in this order. */
    socials: readonly Social[];
    /** Logo image URL; the placeholder roundel is shown when null. */
    logo: string | null;
  };

  hero: {
    /** Heading before the city: «Экспертная стоматология» → «… в Астане». */
    titleStart: string;
    /** Two lines max, ≤ 91 characters (see limits.ts). */
    lead: string;
    /**
     * Five cards under the hero. Cards 1, 3, 5 carry a tooth picture and a small caption;
     * cards 2 and 4 are big text (≤ 12 characters per line).
     */
    cards: readonly [Lines, Lines, Lines, Lines, Lines];
  };

  /** «Почему пациенты выбирают нас»: exactly three cards. */
  reasons: readonly [Reason, Reason, Reason];

  /** Hidden (section and menu item) when null, e.g. while the founder is unknown. */
  founder: {
    name: string;
    role: string;
    /** Approx. 200–280 characters (four lines on desktop). */
    quote: string;
    fullTextUrl: string | null;
    photo?: string;
  } | null;

  services: {
    treatment: { title: string; items: readonly [string, string, string] };
    /** Dark photo card next to «Лечение зубов». */
    featured: { title: string; description: string; price: string | null; priceFallback: string };
    implants: { title: string; items: readonly [string, string] };
    prosthetics: { title: string; items: readonly [string, string, string] };
    /** Exactly eight pills. */
    popular: readonly [string, string, string, string, string, string, string, string];
  };

  /** The first three also appear as avatars in the appointment banner. */
  doctors: readonly Doctor[];
};

export type Reason = { key: string; title: Lines; text: string };
