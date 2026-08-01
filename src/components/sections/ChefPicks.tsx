import { useMemo, useState } from 'react';
import type { Dish } from '../../types';
import { allDishes, menuData } from '../../data/menu';
import { useApp } from '../../context/AppContext';
import { Reveal } from '../ui/Reveal';
import { FeatureDishCard } from '../menu/FeatureDishCard';
import { DishModal } from '../menu/DishModal';

const ICON_BY_CATEGORY = Object.fromEntries(menuData.map((c) => [c.id, c.icon]));

/** Curated grid of the chef's signature dishes, each photo-ready. */
export function ChefPicks() {
  const { t } = useApp();
  const [selected, setSelected] = useState<{ dish: Dish; iconName: string } | null>(null);

  const picks = useMemo(
    () =>
      allDishes
        .filter(({ dish }) => dish.badges?.includes('chef'))
        .slice(0, 6)
        .map(({ dish, categoryId }) => ({ dish, iconName: ICON_BY_CATEGORY[categoryId] })),
    [],
  );

  return (
    <section id="chef" className="relative scroll-mt-24 py-20">
      <Reveal className="mx-auto max-w-2xl px-4 text-center">
        <p className="eyebrow mb-3">{t('chef.eyebrow')}</p>
        <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t('chef.title')}</h2>
        <p className="mt-4 text-ink-soft">{t('chef.subtitle')}</p>
        <div className="hairline mx-auto mt-5 w-24" />
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map(({ dish, iconName }, i) => (
          <Reveal key={dish.id} delay={Math.min(i * 0.06, 0.3)}>
            <FeatureDishCard
              dish={dish}
              iconName={iconName}
              onOpen={(d) => setSelected({ dish: d, iconName })}
            />
          </Reveal>
        ))}
      </div>

      <DishModal
        dish={selected?.dish ?? null}
        iconName={selected?.iconName ?? ''}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
