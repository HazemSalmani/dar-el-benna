import { allDishes } from '../../data/menu';
import { useApp } from '../../context/AppContext';
import { Reveal } from '../ui/Reveal';

export function About() {
  const { t } = useApp();

  const dishCount = allDishes.length;
  const signatureCount = allDishes.filter(({ dish }) =>
    dish.badges?.some((b) => b === 'chef' || b === 'popular'),
  ).length;

  const stats = [
    { value: `${dishCount}+`, label: t('about.stat.dishes') },
    { value: `${signatureCount}`, label: t('about.stat.signature') },
    { value: '100%', label: t('about.stat.since') },
  ];

  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">{t('about.eyebrow')}</p>
          <h2 className="font-serif text-4xl text-ink sm:text-5xl">{t('about.title')}</h2>
          <div className="hairline my-6 w-20" />
          <p className="text-lg leading-relaxed text-ink-soft">{t('about.body')}</p>

          <dl className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-surface/70 p-4 text-center">
                <dt className="font-serif text-3xl font-semibold text-gradient-gold">{s.value}</dt>
                <dd className="mt-1 text-xs leading-tight text-ink-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Decorative plated composition */}
        <Reveal delay={0.15}>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-full border border-gold/20" />
            <div className="absolute inset-6 rounded-full border border-gold/15" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="glass flex h-3/4 w-3/4 flex-col items-center justify-center gap-3 rounded-full text-center">
                <span className="font-arabic text-4xl text-gold-bright" dir="rtl">
                  دار البنّة
                </span>
                <span className="h-px w-16 bg-gold-soft/50" />
                <span className="font-display text-xs uppercase tracking-[0.35em] text-ink-muted">
                  Est. Tunisie
                </span>
              </div>
            </div>
            {/* Floating accents */}
            <span className="absolute -right-1 top-8 h-3 w-3 rounded-full bg-gold/40" />
            <span className="absolute bottom-10 -left-1 h-2 w-2 rounded-full bg-green/40" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
