import type { Allergen, Language } from '../../types';

const LABELS: Record<Allergen, Record<Language, string>> = {
  gluten: { fr: 'Gluten', ar: 'غلوتين', en: 'Gluten' },
  dairy: { fr: 'Lactose', ar: 'حليب', en: 'Dairy' },
  egg: { fr: 'Œuf', ar: 'بيض', en: 'Egg' },
  fish: { fr: 'Poisson', ar: 'سمك', en: 'Fish' },
  shellfish: { fr: 'Crustacés', ar: 'قشريات', en: 'Shellfish' },
  nuts: { fr: 'Fruits à coque', ar: 'مكسّرات', en: 'Nuts' },
  sesame: { fr: 'Sésame', ar: 'سمسم', en: 'Sesame' },
  soy: { fr: 'Soja', ar: 'صويا', en: 'Soy' },
};

export function allergenLabel(a: Allergen, lang: Language): string {
  return LABELS[a][lang] || LABELS[a].fr;
}

export function AllergenList({ items, lang }: { items: Allergen[]; lang: Language }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((a) => (
        <li
          key={a}
          className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-ink-soft"
        >
          {allergenLabel(a, lang)}
        </li>
      ))}
    </ul>
  );
}
