import { Clock } from 'lucide-react';
import { openingHours, restaurant } from '../../data/restaurant';
import { useApp } from '../../context/AppContext';
import { cn, localize } from '../../lib/utils';
import { Reveal } from '../ui/Reveal';

/** Parse "HH:MM" to minutes; treats 00:00 as end-of-day (1440) when isEnd. */
function toMinutes(hhmm: string, isEnd = false): number {
  const [h, m] = hhmm.split(':').map(Number);
  const total = h * 60 + m;
  return isEnd && total === 0 ? 24 * 60 : total;
}

function computeOpen(): boolean {
  const now = new Date();
  const today = openingHours.find((d) => d.weekday === now.getDay());
  if (!today) return false;
  const [start, end] = today.hours.split('–').map((s) => s.trim());
  if (!start || !end) return false;
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= toMinutes(start) && current <= toMinutes(end, true);
}

export function Hours() {
  const { t, language } = useApp();
  const todayIndex = new Date().getDay();
  const isOpen = computeOpen();

  return (
    <section id="hours" className="relative scroll-mt-24 py-20">
      <div className="mx-auto max-w-2xl px-4">
        <Reveal className="text-center">
          <p className="eyebrow mb-3">{t('hours.eyebrow')}</p>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t('hours.title')}</h2>
          <div className="hairline mx-auto mt-5 w-24" />
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-border bg-surface/70 shadow-soft">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-2/60 px-6 py-4">
              <span className="flex items-center gap-2 text-ink-soft">
                <Clock size={18} className="text-gold" aria-hidden />
                {localize(restaurant.address, language)}
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
                  isOpen ? 'bg-green/15 text-green' : 'bg-red-500/12 text-red-500',
                )}
              >
                <span className={cn('h-2 w-2 rounded-full', isOpen ? 'bg-green' : 'bg-red-500')}>
                  {isOpen && (
                    <span className="block h-full w-full animate-ping rounded-full bg-green" />
                  )}
                </span>
                {isOpen ? t('hours.openNow') : t('hours.closedNow')}
              </span>
            </div>

            <ul>
              {openingHours.map((day) => {
                const isToday = day.weekday === todayIndex;
                return (
                  <li
                    key={day.weekday}
                    className={cn(
                      'flex items-center justify-between px-6 py-3.5 text-sm transition-colors',
                      isToday ? 'bg-gold/[0.06] font-semibold text-ink' : 'text-ink-soft',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {localize(day.day, language)}
                      {isToday && (
                        <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[0.6rem] uppercase tracking-wide text-gold-bright">
                          {t('hours.today')}
                        </span>
                      )}
                    </span>
                    <span className="tabular-nums">{day.hours}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
