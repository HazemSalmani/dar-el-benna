import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DishImageProps {
  src?: string;
  alt: string;
  icon: LucideIcon;
  className?: string;
  /** Deterministic seed (dish id) to vary the placeholder tint. */
  seed?: string;
  priority?: boolean;
}

/** Simple stable hash → hue offset so placeholders feel varied but calm. */
function seedHue(seed = ''): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360;
  return h;
}

/**
 * Renders a real dish photo when `src` is set (lazy, with skeleton), otherwise a
 * refined monogram/icon placeholder. The whole surface is photo-ready: adding a
 * URL to the dish data lights up the image with zero component changes.
 */
export function DishImage({ src, alt, icon: Icon, className, seed, priority }: DishImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const hue = seedHue(seed);
  const showPlaceholder = !src || errored;

  return (
    <div
      className={cn('relative overflow-hidden bg-surface-2', className)}
      style={
        showPlaceholder
          ? {
              background: `radial-gradient(120% 120% at 30% 20%, hsl(${hue} 20% 32% / 0.28), transparent 60%), linear-gradient(150deg, var(--surface-2), var(--surface))`,
            }
          : undefined
      }
    >
      {showPlaceholder ? (
        <div className="absolute inset-0 grid place-items-center">
          {/* Ornamental frame */}
          <div className="absolute inset-3 rounded-[inherit] border border-gold/15" />
          <div className="flex flex-col items-center gap-2 text-gold/60">
            <Icon size={34} strokeWidth={1.25} aria-hidden />
            <span
              className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-ink-muted"
              aria-hidden
            >
              Dar El Benna
            </span>
          </div>
        </div>
      ) : (
        <>
          {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={cn(
              'h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
              loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105',
            )}
          />
        </>
      )}
    </div>
  );
}
