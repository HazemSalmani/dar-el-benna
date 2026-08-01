import { Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const { t } = useApp();

  return (
    <div className="relative flex-1">
      <Search
        size={17}
        className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
        aria-hidden
      />
      <input
        type="search"
        inputMode="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('search.placeholder')}
        aria-label={t('search.placeholder')}
        className="w-full rounded-full border border-border bg-surface py-2.5 ps-10 pe-10 text-sm text-ink shadow-soft outline-none transition-colors placeholder:text-ink-muted focus:border-gold-soft"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={t('search.clear')}
          className="absolute end-2.5 top-1/2 grid -translate-y-1/2 place-items-center rounded-full p-1 text-ink-muted transition-colors hover:text-ink"
        >
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
