import { Maximize2 } from 'lucide-react';
import type { Dish } from '../../types';
import { useApp } from '../../context/AppContext';
import { formatPrice, localize } from '../../lib/utils';
import { getCategoryIcon } from '../../lib/icons';
import { DishImage } from '../ui/DishImage';
import { Badge } from '../ui/Badge';
import { SpiceIndicator } from '../ui/SpiceIndicator';
import { FavoriteButton } from '../ui/FavoriteButton';

interface FeatureDishCardProps {
  dish: Dish;
  iconName: string;
  onOpen: (dish: Dish) => void;
}

/** A larger, photo-led card used for chef recommendations and sharing platters. */
export function FeatureDishCard({ dish, iconName, onOpen }: FeatureDishCardProps) {
  const { language, t } = useApp();
  const name = localize(dish.name, language);
  const description = localize(dish.description, language);
  const Icon = getCategoryIcon(iconName);

  return (
    <article className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
      <button
        type="button"
        onClick={() => onOpen(dish)}
        className="relative block aspect-[4/3] w-full"
        aria-label={`${name} — ${t('dish.viewImage')}`}
      >
        <DishImage
          src={dish.image}
          alt={name}
          icon={Icon}
          seed={dish.id}
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

        <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {dish.badges?.map((b) => <Badge key={b} badge={b} />)}
        </span>

        <span className="absolute bottom-3 right-3 grid place-items-center rounded-full bg-black/40 p-2 text-white/90 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Maximize2 size={15} aria-hidden />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg leading-tight text-ink">{name}</h3>
          <FavoriteButton dishId={dish.id} />
        </div>

        {description && (
          <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{description}</p>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="font-sans text-base font-semibold tabular-nums text-gold-bright">
            {dish.price > 0 ? formatPrice(dish.price) : localize(dish.priceNote, language)}
          </span>
          {dish.spice ? <SpiceIndicator level={dish.spice} size={15} /> : null}
        </div>
      </div>
    </article>
  );
}
