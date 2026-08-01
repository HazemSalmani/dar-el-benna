import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../lib/utils';
import type { TranslationKey } from '../../i18n/translations';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';

const NAV_LINKS: { href: string; key: TranslationKey }[] = [
  { href: '#menu', key: 'nav.menu' },
  { href: '#about', key: 'nav.about' },
  { href: '#hours', key: 'nav.hours' },
  { href: '#contact', key: 'nav.contact' },
];

export function Header() {
  const { t } = useApp();
  const scrolled = useScrolled(32);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'glass shadow-soft' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gold-soft after:transition-transform hover:after:scale-x-100"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
