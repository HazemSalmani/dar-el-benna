import { ChefHat, Heart, LayoutGrid, Leaf, Sparkles, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useFavorites } from '../../context/FavoritesContext';
import { cn } from '../../lib/utils';
import type { TranslationKey } from '../../i18n/translations';

export type MenuFilter = 'all' | 'popular' | 'new' | 'chef' | 'vegetarian' | 'favorites';

const FILTERS: { id: MenuFilter; icon: LucideIcon; key: TranslationKey }[] = [
  { id: 'all', icon: LayoutGrid, key: 'filter.all' },
  { id: 'popular', icon: Star, key: 'filter.popular' },
  { id: 'chef', icon: ChefHat, key: 'filter.chef' },
  { id: 'new', icon: Sparkles, key: 'filter.new' },
  { id: 'vegetarian', icon: Leaf, key: 'filter.vegetarian' },
  { id: 'favorites', icon: Heart, key: 'filter.favorites' },
];

interface FilterBarProps {
  active: MenuFilter;
  onChange: (filter: MenuFilter) => void;
}

export function FilterBar({ active, onChange }: FilterBarProps) {
  const { t } = useApp();
  const { count } = useFavorites();

  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto">
      {FILTERS.map(({ id, icon: Icon, key }) => {
        const isActive = active === id;
        const showCount = id === 'favorites' && count > 0;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={isActive}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300',
              isActive
                ? 'border-gold-soft bg-gold/12 text-gold-bright'
                : 'border-border bg-surface text-ink-soft hover:border-border-strong hover:text-ink',
            )}
          >
            <Icon size={14} strokeWidth={2} aria-hidden />
            {t(key)}
            {showCount && (
              <span className="grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[0.6rem] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
