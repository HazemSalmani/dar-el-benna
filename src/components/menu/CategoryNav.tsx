import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { menuData } from '../../data/menu';
import { useApp } from '../../context/AppContext';
import { getCategoryIcon } from '../../lib/icons';
import { cn, localize } from '../../lib/utils';

interface CategoryNavProps {
  active: string;
  onSelect: (id: string) => void;
}

/** Horizontally-scrolling category chips with an animated active pill. */
export function CategoryNav({ active, onSelect }: CategoryNavProps) {
  const { language } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  // Keep the active chip in view as the user scrolls the page.
  useEffect(() => {
    const el = containerRef.current?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="no-scrollbar flex gap-2 overflow-x-auto py-1"
      role="tablist"
      aria-label="Menu categories"
    >
      {menuData.map((cat) => {
        const Icon = getCategoryIcon(cat.icon);
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            data-chip={cat.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={cn(
              'relative flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
              isActive ? 'text-bg' : 'text-ink-soft hover:text-ink',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="active-chip"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              <Icon size={15} strokeWidth={2} aria-hidden />
              {localize(cat.label, language)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
