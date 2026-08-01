import { motion } from 'framer-motion';
import { restaurant } from '../data/restaurant';
import { useApp } from '../context/AppContext';

/** Brief, elegant brand reveal shown on first paint. */
export function IntroLoader() {
  const { t } = useApp();

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          className="relative grid h-20 w-20 place-items-center rounded-full border border-gold/40"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold-bright"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          />
          <span className="font-display text-xl font-semibold text-gradient-gold">DB</span>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          <p className="font-arabic text-lg text-gold-bright" dir="rtl">
            {restaurant.nameAr}
          </p>
          <p className="font-serif text-xl text-ink">{restaurant.name}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-ink-muted">{t('loading')}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
