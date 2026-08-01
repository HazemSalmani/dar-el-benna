import { Instagram } from 'lucide-react';
import { restaurant } from '../../data/restaurant';
import { menuData } from '../../data/menu';
import { useApp } from '../../context/AppContext';
import { getCategoryIcon } from '../../lib/icons';
import { Reveal } from '../ui/Reveal';

// Six representative categories power the placeholder tiles until real posts
// are supplied. Each tile links to the restaurant's Instagram profile.
const TILES = menuData.slice(0, 6);

export function InstagramGallery() {
  const { t } = useApp();

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">{t('footer.follow')}</p>
          <a
            href={restaurant.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-serif text-2xl text-ink transition-colors hover:text-gold-bright"
          >
            <Instagram size={22} className="text-gold" aria-hidden />
            {restaurant.instagramHandle}
          </a>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TILES.map((cat, i) => {
            const Icon = getCategoryIcon(cat.icon);
            const hue = (i * 47) % 360;
            return (
              <Reveal key={cat.id} delay={Math.min(i * 0.05, 0.25)}>
                <a
                  href={restaurant.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${restaurant.instagramHandle} — Instagram`}
                  className="group relative block aspect-square overflow-hidden rounded-xl border border-border"
                  style={{
                    background: `radial-gradient(120% 120% at 30% 20%, hsl(${hue} 22% 34% / 0.3), transparent 60%), linear-gradient(150deg, var(--surface-2), var(--surface))`,
                  }}
                >
                  <span className="absolute inset-0 grid place-items-center text-gold/50 transition-transform duration-500 group-hover:scale-110">
                    <Icon size={28} strokeWidth={1.25} aria-hidden />
                  </span>
                  <span className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Instagram size={22} className="text-white" aria-hidden />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
