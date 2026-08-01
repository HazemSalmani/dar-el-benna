import { Flame } from 'lucide-react';
import type { SpiceLevel } from '../../types';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';

interface SpiceIndicatorProps {
  level: SpiceLevel;
  size?: number;
}

/** Three flames, filled up to the dish's spice level. */
export function SpiceIndicator({ level, size = 13 }: SpiceIndicatorProps) {
  const { t } = useApp();
  if (!level) return null;

  return (
    <span
      className="inline-flex items-center gap-px"
      title={`${t('dish.spicy')} · ${level}/3`}
      aria-label={`${t('dish.spicy')} ${level}/3`}
    >
      {[1, 2, 3].map((i) => (
        <Flame
          key={i}
          size={size}
          strokeWidth={2}
          className={cn(
            'transition-colors',
            i <= level ? 'text-red-500/90' : 'text-ink-muted/25',
          )}
          fill={i <= level ? 'currentColor' : 'none'}
          aria-hidden
        />
      ))}
    </span>
  );
}
