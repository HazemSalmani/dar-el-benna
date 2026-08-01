import { ChefHat, Leaf, Sparkles, Star } from 'lucide-react';
import type { DishBadge } from '../../types';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';
import type { TranslationKey } from '../../i18n/translations';

const CONFIG: Record<
  DishBadge,
  { icon: typeof Star; key: TranslationKey; className: string }
> = {
  popular: {
    icon: Star,
    key: 'badge.popular',
    className: 'text-gold-bright bg-gold/12 border-gold/25',
  },
  new: {
    icon: Sparkles,
    key: 'badge.new',
    className: 'text-green bg-green/12 border-green/25',
  },
  chef: {
    icon: ChefHat,
    key: 'badge.chef',
    className: 'text-ink bg-ink/8 border-ink/15',
  },
  vegetarian: {
    icon: Leaf,
    key: 'badge.vegetarian',
    className: 'text-green bg-green/10 border-green/20',
  },
};

interface BadgeProps {
  badge: DishBadge;
  /** Compact = icon only (used inline on dense rows). */
  compact?: boolean;
}

export function Badge({ badge, compact = false }: BadgeProps) {
  const { t } = useApp();
  const { icon: Icon, key, className } = CONFIG[badge];
  const label = t(key);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-medium leading-none',
        compact ? 'p-1' : 'px-2 py-0.5 text-[0.62rem] uppercase tracking-wider',
        className,
      )}
      title={label}
    >
      <Icon size={compact ? 12 : 11} strokeWidth={2} aria-hidden />
      {!compact && <span>{label}</span>}
      {compact && <span className="sr-only">{label}</span>}
    </span>
  );
}
