import { restaurant } from '../../data/restaurant';
import { cn } from '../../lib/utils';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

/** Monogram mark + wordmark. Compact hides the wordmark (mobile header). */
export function Logo({ compact = false, className }: LogoProps) {
  return (
    <a
      href="#top"
      className={cn('group flex items-center gap-3', className)}
      aria-label={`${restaurant.name} — accueil`}
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 bg-gradient-to-br from-gold/15 to-transparent">
        <span className="font-display text-sm font-semibold tracking-tight text-gradient-gold">DB</span>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-lg font-semibold text-ink">{restaurant.name}</span>
          <span className="font-arabic text-xs text-ink-muted">{restaurant.nameAr}</span>
        </span>
      )}
    </a>
  );
}
