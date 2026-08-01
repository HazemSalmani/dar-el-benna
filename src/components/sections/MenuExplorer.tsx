import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import type { Dish, MenuCategory } from '../../types';
import { menuData } from '../../data/menu';
import { useApp } from '../../context/AppContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useActiveCategory } from '../../hooks/useActiveCategory';
import { localize, normalize } from '../../lib/utils';
import { CategoryNav } from '../menu/CategoryNav';
import { SearchBar } from '../menu/SearchBar';
import { FilterBar, type MenuFilter } from '../menu/FilterBar';
import { MenuGroupCard } from '../menu/MenuGroupCard';
import { FeatureDishCard } from '../menu/FeatureDishCard';
import { DishModal } from '../menu/DishModal';
import { Reveal } from '../ui/Reveal';

const CATEGORY_IDS = menuData.map((c) => c.id);

export function MenuExplorer() {
  const { language, t } = useApp();
  const { favorites } = useFavorites();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<MenuFilter>('all');
  const [selected, setSelected] = useState<{ dish: Dish; iconName: string } | null>(null);

  const activeCategory = useActiveCategory(CATEGORY_IDS);
  const isFiltering = query.trim() !== '' || filter !== 'all';

  // Apply search + filter, dropping empty groups and categories.
  const displayed = useMemo<MenuCategory[]>(() => {
    const q = normalize(query);
    const matches = (dish: Dish): boolean => {
      if (filter === 'favorites' && !favorites.includes(dish.id)) return false;
      if (filter === 'vegetarian' && !dish.badges?.includes('vegetarian')) return false;
      if (filter === 'popular' && !dish.badges?.includes('popular')) return false;
      if (filter === 'new' && !dish.badges?.includes('new')) return false;
      if (filter === 'chef' && !dish.badges?.includes('chef')) return false;
      if (q) {
        const haystack = normalize(
          [dish.name.fr, dish.name.en, dish.name.ar, dish.description?.fr, dish.description?.en]
            .filter(Boolean)
            .join(' '),
        );
        if (!haystack.includes(q)) return false;
      }
      return true;
    };

    return menuData
      .map((cat) => ({
        ...cat,
        groups: cat.groups
          .map((g) => ({ ...g, dishes: g.dishes.filter(matches) }))
          .filter((g) => g.dishes.length > 0),
      }))
      .filter((cat) => cat.groups.length > 0);
  }, [query, filter, favorites]);

  const resultCount = displayed.reduce(
    (sum, cat) => sum + cat.groups.reduce((s, g) => s + g.dishes.length, 0),
    0,
  );

  const handleSelectCategory = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openDish = (dish: Dish, iconName: string) => setSelected({ dish, iconName });

  return (
    <section id="menu" className="relative scroll-mt-24 pb-24 pt-16">
      <Reveal className="mx-auto max-w-2xl px-4 text-center">
        <p className="eyebrow mb-3">{t('nav.menu')}</p>
        <h2 className="font-serif text-4xl text-ink sm:text-5xl">
          {language === 'ar' ? 'قائمتنا' : language === 'en' ? 'Our Menu' : 'Notre Carte'}
        </h2>
        <div className="hairline mx-auto mt-5 w-24" />
      </Reveal>

      {/* Sticky toolbar */}
      <div className="sticky top-16 z-40 mt-8">
        <div className="glass mx-auto max-w-6xl rounded-2xl border border-border px-3 py-3 shadow-soft sm:px-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <SearchBar value={query} onChange={setQuery} />
            </div>
            <FilterBar active={filter} onChange={setFilter} />
            {!isFiltering && (
              <div className="border-t border-border/70 pt-2">
                <CategoryNav active={activeCategory} onSelect={handleSelectCategory} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Results / browse */}
      <div className="mx-auto mt-10 max-w-6xl px-4">
        {isFiltering && (
          <p className="mb-6 text-center text-sm text-ink-muted" aria-live="polite">
            {resultCount > 0
              ? `${resultCount} ${language === 'ar' ? 'طبق' : language === 'en' ? 'results' : 'résultats'}`
              : ''}
            {query && ` · ${t('search.resultsFor')} "${query}"`}
          </p>
        )}

        {resultCount === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-16">
            {displayed.map((cat) => (
              <CategoryBlock key={cat.id} category={cat} onOpen={openDish} compact={isFiltering} />
            ))}
          </div>
        )}
      </div>

      <DishModal
        dish={selected?.dish ?? null}
        iconName={selected?.iconName ?? ''}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}

interface CategoryBlockProps {
  category: MenuCategory;
  onOpen: (dish: Dish, iconName: string) => void;
  compact: boolean;
}

function CategoryBlock({ category, onOpen, compact }: CategoryBlockProps) {
  const { language } = useApp();
  const isFeature = category.id === 'mazzas';

  return (
    <div id={category.id} className="scroll-mt-36">
      {!compact && (
        <Reveal className="mb-7 text-center">
          <p className="eyebrow mb-2">{localize(category.eyebrow, language)}</p>
          <h3 className="font-serif text-3xl text-ink">{localize(category.title, language)}</h3>
        </Reveal>
      )}

      {isFeature ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.groups.flatMap((g) =>
            g.dishes.map((dish) => (
              <FeatureDishCard
                key={dish.id}
                dish={dish}
                iconName={category.icon}
                onOpen={(d) => onOpen(d, category.icon)}
              />
            )),
          )}
        </div>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
          {category.groups.map((group, i) => (
            <MenuGroupCard
              key={group.id}
              group={group}
              delay={Math.min(i * 0.05, 0.2)}
              onOpen={(d) => onOpen(d, category.icon)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  const { t } = useApp();
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto flex max-w-sm flex-col items-center gap-4 py-16 text-center"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full border border-border bg-surface-2 text-ink-muted">
          <SearchX size={26} aria-hidden />
        </span>
        <p className="text-ink-soft">{t('search.noResults')}</p>
      </motion.div>
    </AnimatePresence>
  );
}
