import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ThemeToggle() {
  const { theme, toggleTheme, t } = useApp();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t('action.theme')}
      title={t('action.theme')}
      className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-border bg-surface text-ink-soft transition-colors hover:text-gold-bright"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -18, opacity: 0, rotate: -30 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 18, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {isDark ? <Moon size={17} aria-hidden /> : <Sun size={17} aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
