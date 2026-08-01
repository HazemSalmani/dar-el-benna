import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Language, Theme } from '../types';
import { translations, isRTL, type TranslationKey } from '../i18n/translations';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'rtl' | 'ltr';
  /** Translate a UI key for the active language. */
  t: (key: TranslationKey) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('deb.theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('deb.theme', getInitialTheme());
  const [language, setLanguage] = useLocalStorage<Language>('deb.lang', 'fr');

  const dir = isRTL(language) ? 'rtl' : 'ltr';

  // Reflect theme + language + direction on <html> for CSS and a11y.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
  }, [language, dir]);

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    [setTheme],
  );

  const t = useCallback(
    (key: TranslationKey) => translations[language][key] ?? translations.fr[key] ?? key,
    [language],
  );

  const value = useMemo<AppContextValue>(
    () => ({ theme, toggleTheme, language, setLanguage, dir, t }),
    [theme, toggleTheme, language, setLanguage, dir, t],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
