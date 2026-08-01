import { Instagram, MapPin, Phone } from 'lucide-react';
import { restaurant } from '../../data/restaurant';
import { menuData } from '../../data/menu';
import { useApp } from '../../context/AppContext';
import { localize } from '../../lib/utils';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Footer() {
  const { t, language } = useApp();
  const year = new Date().getFullYear();

  const socials = [
    { href: restaurant.instagram, icon: <Instagram size={17} />, label: 'Instagram' },
    { href: `https://wa.me/${restaurant.whatsapp}`, icon: <WhatsAppIcon size={17} />, label: 'WhatsApp' },
    { href: `tel:${restaurant.phone}`, icon: <Phone size={16} />, label: t('contact.call') },
    { href: restaurant.mapsUrl, icon: <MapPin size={16} />, label: t('contact.directions') },
  ];

  return (
    <footer className="relative border-t border-border bg-bg-elevated/60">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <p className="font-arabic text-2xl text-gold-bright" dir="rtl">
              {restaurant.nameAr}
            </p>
            <p className="mt-1 font-serif text-2xl text-ink">{restaurant.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
              {localize(restaurant.tagline, language)}
            </p>
          </div>

          {/* Menu links */}
          <nav aria-label={t('footer.menu')}>
            <h3 className="eyebrow mb-4">{t('footer.menu')}</h3>
            <ul className="space-y-2">
              {menuData.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="text-sm text-ink-soft transition-colors hover:text-gold-bright"
                  >
                    {localize(cat.label, language)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="eyebrow mb-4">{t('footer.follow')}</h3>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-ink-soft transition-colors hover:border-gold-soft hover:text-gold-bright"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center text-sm text-ink-muted sm:flex-row sm:text-start">
          <p>
            © {year} {restaurant.name}. {t('footer.rights')}
          </p>
          <p>
            {t('footer.madeBy')} <span className="font-medium text-ink-soft">Hazem Salmani</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
