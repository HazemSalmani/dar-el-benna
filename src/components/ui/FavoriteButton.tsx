import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFavorites } from '../../context/FavoritesContext';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';

interface FavoriteButtonProps {
  dishId: string;
  size?: number;
  className?: string;
}

export function FavoriteButton({ dishId, size = 18, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useApp();
  const active = isFavorite(dishId);

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(dishId);
      }}
      whileTap={{ scale: 0.8 }}
      aria-pressed={active}
      aria-label={active ? t('dish.removeFavorite') : t('dish.addFavorite')}
      className={cn(
        'grid place-items-center rounded-full p-1.5 transition-colors',
        'hover:bg-gold/10 focus-visible:bg-gold/10',
        active ? 'text-red-500' : 'text-ink-muted hover:text-ink-soft',
        className,
      )}
    >
      <motion.span
        key={active ? 'on' : 'off'}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 18 }}
      >
        <Heart size={size} strokeWidth={2} fill={active ? 'currentColor' : 'none'} aria-hidden />
      </motion.span>
    </motion.button>
  );
}
