import { Info } from 'lucide-react';
import type { Dish } from '../../types';
import { useApp } from '../../context/AppContext';
import { cn, formatPrice, localize } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import { SpiceIndicator } from '../ui/SpiceIndicator';
import { FavoriteButton } from '../ui/FavoriteButton';

interface DishRowProps {
  dish: Dish;
  onOpen: (dish: Dish) => void;
}

/** One interactive line of a menu group: name, badges, spice, price, favorite. */
export function DishRow({ dish, onOpen }: DishRowProps) {
  const { language, t } = useApp();
  const unavailable = dish.available === false;
  const name = localize(dish.name, language);
  const priceLabel = dish.price > 0 ? formatPrice(dish.price) : localize(dish.priceNote, language);

  return (
    <li
      className={cn(
        'group/row relative flex items-center gap-3 rounded-xl px-3 py-2.5 -mx-3',
        'transition-colors duration-300 hover:bg-gold/[0.06] focus-within:bg-gold/[0.06]',
        unavailable && 'opacity-55',
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(dish)}
        className="flex min-w-0 flex-1 items-center gap-2 text-start"
        aria-label={`${name} — ${t('dish.details')}`}
      >
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="truncate font-medium text-ink">{name}</span>
            {dish.badges?.map((b) => <Badge key={b} badge={b} compact />)}
            {dish.spice ? <SpiceIndicator level={dish.spice} /> : null}
          </span>
          {dish.description && (
            <span className="mt-0.5 line-clamp-1 text-xs text-ink-muted">
              {localize(dish.description, language)}
            </span>
          )}
        </span>
        <Info
          size={13}
          className="shrink-0 text-ink-muted opacity-0 transition-opacity group-hover/row:opacity-100"
          aria-hidden
        />
      </button>

      {/* Dotted leader */}
      <span
        className="mx-1 hidden h-px flex-1 self-center border-b border-dotted border-border-strong/60 sm:block"
        aria-hidden
      />

      <span className="flex shrink-0 items-center gap-1">
        {unavailable ? (
          <span className="text-xs font-medium uppercase tracking-wide text-ink-muted">
            {t('dish.unavailable')}
          </span>
        ) : (
          <span className="font-sans text-sm font-semibold tabular-nums text-gold-bright">
            {priceLabel}
          </span>
        )}
        <FavoriteButton dishId={dish.id} size={16} />
      </span>
    </li>
  );
}
