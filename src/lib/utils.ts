import type { Language, Localized } from '../types';

/** Tiny classnames helper — joins truthy strings, no dependency needed. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Format a TND price as `X.XXX DT`. Returns an em dash for zero/market-price. */
export function formatPrice(price: number): string {
  if (!price || price <= 0) return '—';
  return `${price.toFixed(3)} DT`;
}

/** Resolve a localized string, falling back to French then any available value. */
export function localize(value: Localized | undefined, lang: Language): string {
  if (!value) return '';
  return value[lang] || value.fr || value.en || value.ar || '';
}

/** Normalize text for accent-insensitive search (café → cafe). */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}
