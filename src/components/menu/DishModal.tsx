import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Flame as FlameIcon, Maximize2, Plus, Utensils, X } from 'lucide-react';
import type { Dish } from '../../types';
import { useApp } from '../../context/AppContext';
import { formatPrice, localize } from '../../lib/utils';
import { getCategoryIcon } from '../../lib/icons';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { DishImage } from '../ui/DishImage';
import { Badge } from '../ui/Badge';
import { SpiceIndicator } from '../ui/SpiceIndicator';
import { FavoriteButton } from '../ui/FavoriteButton';
import { AllergenList } from '../ui/AllergenList';
import { Lightbox } from './Lightbox';

interface DishModalProps {
  dish: Dish | null;
  iconName: string;
  onClose: () => void;
}

export function DishModal({ dish, iconName, onClose }: DishModalProps) {
  const { language, t, dir } = useApp();
  const [lightbox, setLightbox] = useState(false);
  useLockBodyScroll(!!dish);

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') (lightbox ? setLightbox(false) : onClose());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dish, lightbox, onClose]);

  const Icon = getCategoryIcon(iconName);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={localize(dish.name, language)}
        >
          <div
            className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-border bg-bg-elevated shadow-lift sm:rounded-3xl"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            dir={dir}
          >
            {/* Image header */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLightbox(true)}
                className="block aspect-[16/10] w-full"
                aria-label={t('dish.viewImage')}
              >
                <DishImage
                  src={dish.image}
                  alt={localize(dish.name, language)}
                  icon={Icon}
                  seed={dish.id}
                  priority
                  className="h-full w-full"
                />
                <span className="absolute bottom-3 end-3 grid place-items-center rounded-full bg-black/45 p-2 text-white/90 backdrop-blur-sm">
                  <Maximize2 size={16} aria-hidden />
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('action.close')}
                className="glass absolute top-3 end-3 grid place-items-center rounded-full p-2 text-ink transition-transform hover:scale-105"
              >
                <X size={18} aria-hidden />
              </button>

              <span className="absolute start-3 top-3 flex flex-wrap gap-1.5">
                {dish.badges?.map((b) => <Badge key={b} badge={b} />)}
              </span>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl text-ink">{localize(dish.name, language)}</h2>
                  {dish.spice ? (
                    <div className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
                      <SpiceIndicator level={dish.spice} />
                      <span>
                        {t('dish.spicy')} · {dish.spice}/3
                      </span>
                    </div>
                  ) : null}
                </div>
                <FavoriteButton dishId={dish.id} size={22} />
              </div>

              {dish.description && (
                <p className="mt-3 text-ink-soft">{localize(dish.description, language)}</p>
              )}

              {/* Meta chips */}
              {(dish.prepTime || dish.calories) && (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {dish.prepTime ? (
                    <MetaTile
                      icon={<Clock size={16} />}
                      label={t('dish.prepTime')}
                      value={`${dish.prepTime} ${t('dish.minutes')}`}
                    />
                  ) : null}
                  {dish.calories ? (
                    <MetaTile
                      icon={<FlameIcon size={16} />}
                      label={t('dish.calories')}
                      value={`${dish.calories} kcal`}
                    />
                  ) : null}
                </div>
              )}

              {dish.ingredients && dish.ingredients.length > 0 && (
                <section className="mt-6">
                  <SectionLabel icon={<Utensils size={14} />}>{t('dish.ingredients')}</SectionLabel>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {dish.ingredients.map((ing, i) => (
                      <li
                        key={i}
                        className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-ink-soft"
                      >
                        {localize(ing, language)}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {dish.allergens && dish.allergens.length > 0 && (
                <section className="mt-6">
                  <SectionLabel icon={<Plus size={14} />}>{t('dish.allergens')}</SectionLabel>
                  <div className="mt-2">
                    <AllergenList items={dish.allergens} lang={language} />
                  </div>
                </section>
              )}
            </div>

            {/* Price footer */}
            <div className="flex items-center justify-between border-t border-border bg-surface/60 px-6 py-4">
              {dish.available === false ? (
                <span className="text-sm font-medium uppercase tracking-wide text-ink-muted">
                  {t('dish.unavailable')}
                </span>
              ) : (
                <span className="font-serif text-2xl font-semibold tabular-nums text-gold-bright">
                  {dish.price > 0 ? formatPrice(dish.price) : localize(dish.priceNote, language)}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-bg transition-transform hover:scale-[1.03] active:scale-95"
              >
                {t('action.close')}
              </button>
            </div>
          </motion.div>

          <Lightbox
            open={lightbox}
            onClose={() => setLightbox(false)}
            src={dish.image}
            alt={localize(dish.name, language)}
            icon={Icon}
            seed={dish.id}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MetaTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-3 py-2.5">
      <span className="grid place-items-center rounded-full bg-gold/12 p-2 text-gold-bright">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.65rem] uppercase tracking-wider text-ink-muted">{label}</span>
        <span className="block truncate text-sm font-medium text-ink">{value}</span>
      </span>
    </div>
  );
}

function SectionLabel({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
      <span className="text-gold">{icon}</span>
      {children}
    </h3>
  );
}
