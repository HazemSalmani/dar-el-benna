/**
 * Core domain types for the Dar El Benna digital menu.
 * The menu is fully data-driven: sections render from `menuData`, so adding a
 * dish or category never requires touching a component.
 */

export type Language = 'fr' | 'ar' | 'en';

export type Theme = 'light' | 'dark';

/** A string that may be provided per-language. `fr` is required and used as fallback. */
export interface Localized {
  fr: string;
  ar?: string;
  en?: string;
}

export type DishBadge = 'popular' | 'new' | 'chef' | 'vegetarian';

/** 0 = not spicy, 1 = mild, 2 = medium, 3 = hot. */
export type SpiceLevel = 0 | 1 | 2 | 3;

export type Allergen =
  | 'gluten'
  | 'dairy'
  | 'egg'
  | 'fish'
  | 'shellfish'
  | 'nuts'
  | 'sesame'
  | 'soy';

export interface Dish {
  id: string;
  name: Localized;
  /** Short evocative description shown on the card and in the detail modal. */
  description?: Localized;
  /** Price in Tunisian Dinar (TND). Rendered as `X.XXX DT`. */
  price: number;
  /** Optional second price (e.g. large size / market price note). */
  priceNote?: Localized;
  badges?: DishBadge[];
  spice?: SpiceLevel;
  allergens?: Allergen[];
  /** Preparation time in minutes (optional, shown in detail view). */
  prepTime?: number;
  /** Approximate energy in kcal (optional). */
  calories?: number;
  /** Key ingredients, shown in the detail view. */
  ingredients?: Localized[];
  /** Defaults to true when omitted. */
  available?: boolean;
  /** Accent image URL — drop a real photo here later; a placeholder renders otherwise. */
  image?: string;
}

/** A titled group of dishes within a category (e.g. "Sauce Rouge" under Pastas). */
export interface DishGroup {
  id: string;
  title?: Localized;
  eyebrow?: Localized;
  dishes: Dish[];
}

export interface MenuCategory {
  id: string;
  /** Short label used in the sticky chip navigation. */
  label: Localized;
  /** Full section heading. */
  title: Localized;
  eyebrow: Localized;
  /** Lucide icon name resolved in the chip nav. */
  icon: string;
  groups: DishGroup[];
}
