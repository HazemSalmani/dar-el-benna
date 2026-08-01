import type { Localized } from '../types';

/**
 * Single source of truth for restaurant contact & meta.
 * ⚠️ Update the phone, address and map link with the real values when available.
 * Everything here is surfaced in the footer, contact bar and floating actions.
 */
export const restaurant = {
  name: 'Dar El Benna',
  nameAr: 'دار البنّة',
  tagline: {
    fr: 'Cuisine tunisienne de caractère — sandwichs signature, pâtes, plats & mazzas à partager.',
    ar: 'مطبخ تونسي أصيل — سندويتشات، باستا، أطباق ومازّات للمشاركة.',
    en: 'Tunisian cuisine with character — signature sandwiches, pasta, mains & mazzas to share.',
  } as Localized,

  // Contact — replace with the restaurant's real details.
  phone: '+21692205937',
  phoneDisplay: '+216 92 205 937',
  whatsapp: '21692205937',

  instagram: 'https://www.instagram.com/dar_elbenna_restaurant/',
  instagramHandle: '@dar_elbenna_restaurant',

  // A search-based maps link works even without exact coordinates.
  mapsQuery: 'Dar El Benna Restaurant Tunisie',
  get mapsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapsQuery)}`;
  },

  address: {
    fr: 'Tunisie',
    ar: 'تونس',
    en: 'Tunisia',
  } as Localized,

  currency: 'DT',
} as const;

export interface OpeningDay {
  day: Localized;
  hours: string;
  /** 0 = Sunday … 6 = Saturday, to highlight "today". */
  weekday: number;
}

export const openingHours: OpeningDay[] = [
  { weekday: 1, day: { fr: 'Lundi', ar: 'الإثنين', en: 'Monday' }, hours: '11:00 – 23:00' },
  { weekday: 2, day: { fr: 'Mardi', ar: 'الثلاثاء', en: 'Tuesday' }, hours: '11:00 – 23:00' },
  { weekday: 3, day: { fr: 'Mercredi', ar: 'الأربعاء', en: 'Wednesday' }, hours: '11:00 – 23:00' },
  { weekday: 4, day: { fr: 'Jeudi', ar: 'الخميس', en: 'Thursday' }, hours: '11:00 – 23:00' },
  { weekday: 5, day: { fr: 'Vendredi', ar: 'الجمعة', en: 'Friday' }, hours: '11:00 – 00:00' },
  { weekday: 6, day: { fr: 'Samedi', ar: 'السبت', en: 'Saturday' }, hours: '11:00 – 00:00' },
  { weekday: 0, day: { fr: 'Dimanche', ar: 'الأحد', en: 'Sunday' }, hours: '11:00 – 23:00' },
];
