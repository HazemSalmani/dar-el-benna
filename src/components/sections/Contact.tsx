import { Instagram, MapPin, Phone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { ReactNode } from 'react';
import { restaurant } from '../../data/restaurant';
import { useApp } from '../../context/AppContext';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Contact() {
  const { t } = useApp();
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://darelbenna.netlify.app';
  const whatsappUrl = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(
    t('contact.whatsappMessage'),
  )}`;

  const actions: { href: string; icon: ReactNode; label: string; primary?: boolean }[] = [
    { href: whatsappUrl, icon: <WhatsAppIcon size={20} />, label: t('contact.whatsapp'), primary: true },
    { href: `tel:${restaurant.phone}`, icon: <Phone size={19} />, label: t('contact.call') },
    { href: restaurant.mapsUrl, icon: <MapPin size={19} />, label: t('contact.directions') },
    { href: restaurant.instagram, icon: <Instagram size={19} />, label: t('contact.instagram') },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="text-center">
          <p className="eyebrow mb-3">{t('contact.eyebrow')}</p>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t('contact.title')}</h2>
          <div className="hairline mx-auto mt-5 w-24" />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Actions */}
          <Reveal className="grid gap-4 sm:grid-cols-2">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                target={a.href.startsWith('http') ? '_blank' : undefined}
                rel={a.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={
                  'card-hover flex items-center gap-4 rounded-2xl border p-5 transition-colors ' +
                  (a.primary
                    ? 'border-green/40 bg-green/10 text-ink hover:border-green'
                    : 'border-border bg-surface/70 text-ink hover:border-gold-soft')
                }
              >
                <span
                  className={
                    'grid h-12 w-12 shrink-0 place-items-center rounded-full ' +
                    (a.primary ? 'bg-green/20 text-green' : 'bg-gold/12 text-gold-bright')
                  }
                >
                  {a.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{a.label}</span>
                  {a.label === t('contact.call') && (
                    <span className="block truncate text-sm text-ink-muted" dir="ltr">
                      {restaurant.phoneDisplay}
                    </span>
                  )}
                  {a.label === t('contact.instagram') && (
                    <span className="block truncate text-sm text-ink-muted" dir="ltr">
                      {restaurant.instagramHandle}
                    </span>
                  )}
                </span>
              </a>
            ))}
          </Reveal>

          {/* QR card */}
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface/70 p-8 text-center shadow-soft">
              <div className="rounded-2xl bg-white p-4 shadow-soft">
                <QRCodeSVG
                  value={siteUrl}
                  size={148}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#1a1c12"
                />
              </div>
              <div>
                <p className="font-serif text-lg text-ink">{t('qr.title')}</p>
                <p className="mt-1 text-sm text-ink-muted">{t('qr.subtitle')}</p>
              </div>
              <p className="font-arabic text-lg text-gold-bright" dir="rtl">
                {restaurant.nameAr}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
