import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Globe } from 'lucide-react';
import type { Language } from '../../types';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';

const LANGS: { code: Language; label: string; native: string }[] = [
  { code: 'fr', label: 'Français', native: 'FR' },
  { code: 'ar', label: 'العربية', native: 'ع' },
  { code: 'en', label: 'English', native: 'EN' },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t, dir } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = LANGS.find((l) => l.code === language)!;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('action.language')}
        className="flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-ink-soft transition-colors hover:text-gold-bright"
      >
        <Globe size={16} aria-hidden />
        <span className="text-xs font-semibold">{current.native}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'glass absolute top-11 z-50 w-40 overflow-hidden rounded-2xl p-1.5 shadow-lift',
              dir === 'rtl' ? 'start-0' : 'end-0',
            )}
          >
            {LANGS.map((l) => {
              const selected = l.code === language;
              return (
                <li key={l.code} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage(l.code);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors',
                      selected ? 'bg-gold/12 text-gold-bright' : 'text-ink-soft hover:bg-surface-2',
                    )}
                  >
                    <span className={l.code === 'ar' ? 'font-arabic text-base' : ''}>{l.label}</span>
                    {selected && <Check size={15} aria-hidden />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
