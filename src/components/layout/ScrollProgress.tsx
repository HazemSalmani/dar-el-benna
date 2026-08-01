import { useScrollProgress } from '../../hooks/useScrollProgress';

/** Thin gold reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent" aria-hidden>
      <div
        className="h-full origin-left bg-gradient-to-r from-gold to-gold-bright transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
