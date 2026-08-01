import type { Dish, DishGroup } from '../../types';
import { useApp } from '../../context/AppContext';
import { localize } from '../../lib/utils';
import { Reveal } from '../ui/Reveal';
import { DishRow } from './DishRow';

interface MenuGroupCardProps {
  group: DishGroup;
  onOpen: (dish: Dish) => void;
  delay?: number;
}

/** A titled card listing a group of dishes, styled like a refined menu page. */
export function MenuGroupCard({ group, onOpen, delay = 0 }: MenuGroupCardProps) {
  const { language } = useApp();
  const title = localize(group.title, language);
  const eyebrow = localize(group.eyebrow, language);

  return (
    <Reveal
      as="article"
      delay={delay}
      className="card-hover flex flex-col rounded-2xl border border-border bg-surface/80 p-6 shadow-soft backdrop-blur-sm"
    >
      {(title || eyebrow) && (
        <header className="mb-4">
          {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
          {title && <h3 className="font-serif text-xl text-ink">{title}</h3>}
          <div className="hairline mt-3 w-12" />
        </header>
      )}
      <ul className="flex flex-col gap-0.5">
        {group.dishes.map((dish) => (
          <DishRow key={dish.id} dish={dish} onOpen={onOpen} />
        ))}
      </ul>
    </Reveal>
  );
}
