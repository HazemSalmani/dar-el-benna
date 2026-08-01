import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check, Share2 } from 'lucide-react';
import { restaurant } from './../data/restaurant';
import { useApp } from '../context/AppContext';
import { useScrolled } from '../hooks/useScrolled';
import { WhatsAppIcon } from './ui/WhatsAppIcon';

export function FloatingActions() {
  const { t } = useApp();
  const showTop = useScrolled(600);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(
    t('contact.whatsappMessage'),
  )}`;

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = { title: restaurant.name, text: t('hero.eyebrow'), url };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      /* user cancelled — fall through to copy */
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="fixed bottom-5 end-5 z-40 flex flex-col items-center gap-3">
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass absolute -top-11 end-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-ink shadow-lift"
          >
            <span className="flex items-center gap-1.5">
              <Check size={13} className="text-green" aria-hidden />
              {t('action.linkCopied')}
            </span>
          </motion.span>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t('action.backToTop')}
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-ink-soft shadow-lift transition-colors hover:text-gold-bright"
          >
            <ArrowUp size={19} aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleShare}
        aria-label={t('action.share')}
        className="grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-ink-soft shadow-lift transition-colors hover:text-gold-bright"
      >
        <Share2 size={18} aria-hidden />
      </button>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('contact.whatsapp')}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift"
      >
        <WhatsAppIcon size={26} />
      </motion.a>
    </div>
  );
}
