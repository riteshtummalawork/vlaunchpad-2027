import { EVENT_CONFIG } from '@/data/event';
import { AnimatedCounter } from '@/components/animations/AnimatedCounter';
import { SectionHead } from '@/components/ui/SectionHead';

export function StatsSection() {
  const historical = EVENT_CONFIG.stats.filter((s) => s.scope === 'historical');
  const upcoming2027 = EVENT_CONFIG.stats.filter((s) => s.scope === 'edition-2027');

  return (
    <section className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Track record"
          title="Historical legacy and 2027 status"
          intro={
            <p className="text-[var(--muted)]">
              Verified outcomes from Editions 1 to 5 paired with confirmed targets and awards for V-LaunchPad 2027.
            </p>
          }
        />

        <p className="text-sm font-semibold text-[var(--ink)] pb-3">Editions 1 to 5 (2022 to 2026)</p>
        <div className="rule-grid md:grid-cols-3">
          {historical.map((stat) => (
            <div key={stat.id} className="p-6 sm:p-8 flex flex-col">
              <div className="font-display text-[var(--ink)] tabular leading-none" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} fallbackText={stat.displayFallback} />
              </div>
              <p className="mt-4 font-semibold text-[var(--ink)]">{stat.label}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{stat.note}</p>
            </div>
          ))}
        </div>

        <p className="text-sm font-semibold text-[var(--ink)] pt-10 pb-3">6th edition (2027), confirmed</p>
        <div className="rule-grid md:grid-cols-3">
          {upcoming2027.map((stat) => (
            <div key={stat.id} className="p-6 sm:p-8">
              <div className="font-display text-[var(--ink)] tabular leading-[1.05]" style={{ fontSize: 'var(--text-h2)' }}>
                {stat.displayFallback}
              </div>
              <p className="mt-3 font-semibold text-[var(--ink)]">{stat.label}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
