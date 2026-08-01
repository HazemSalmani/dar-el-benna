import { motion } from 'framer-motion';
import { ArrowDown, UtensilsCrossed } from 'lucide-react';
import { restaurant } from '../../data/restaurant';
import { useApp } from '../../context/AppContext';
import { localize } from '../../lib/utils';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { t, language } = useApp();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pt-20 text-center"
    >
      {/* Ornamental oversized monogram */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center font-display text-[42vw] font-semibold leading-none text-gold/[0.04] select-none sm:text-[30vw]"
      >
        DB
      </span>

      <motion.div variants={container} initial="hidden" animate="show" className="relative max-w-2xl">
        <motion.p variants={item} className="eyebrow mb-6">
          {t('hero.eyebrow')}
        </motion.p>

        <motion.p
          variants={item}
          className="font-arabic text-2xl text-gold-bright sm:text-3xl"
          dir="rtl"
        >
          {restaurant.nameAr}
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-2 font-serif text-6xl font-semibold tracking-tight text-ink sm:text-7xl md:text-8xl"
        >
          {restaurant.name}
        </motion.h1>

        <motion.div variants={item} className="mx-auto my-6 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-soft" />
          <UtensilsCrossed size={18} className="text-gold" aria-hidden />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-soft" />
        </motion.div>

        <motion.p variants={item} className="mx-auto max-w-xl text-balance text-lg text-ink-soft">
          {localize(restaurant.tagline, language)}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg shadow-lift transition-transform hover:scale-[1.03] active:scale-95"
          >
            {t('hero.discover')}
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-gold-soft hover:text-gold-bright"
          >
            {t('hero.reserve')}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#menu"
        aria-label={t('hero.scroll')}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-ink-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">{t('hero.scroll')}</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
