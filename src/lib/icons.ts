import {
  CupSoda,
  Flame,
  Grape,
  IceCreamCone,
  Plus,
  Salad,
  Sandwich,
  UtensilsCrossed,
  Wheat,
  type LucideIcon,
} from 'lucide-react';

/** Maps the `icon` string on a category to its Lucide component. */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Sandwich,
  Wheat,
  Salad,
  UtensilsCrossed,
  Flame,
  Grape,
  IceCreamCone,
  CupSoda,
  Plus,
};

export function getCategoryIcon(name: string): LucideIcon {
  return CATEGORY_ICONS[name] ?? UtensilsCrossed;
}
