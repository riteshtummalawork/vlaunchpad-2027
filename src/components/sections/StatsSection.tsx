import { EVENT_CONFIG } from '@/data/event';
import { AnimatedCounter } from '@/components/animations/AnimatedCounter';
import { RevealText } from '@/components/animations/RevealText';

export function StatsSection() {
  const historical = EVENT_CONFIG.stats.filter((s) => s.scope === 'historical');
  const upcoming2027 = EVENT_CONFIG.stats.filter((s) => s.scope === 'edition-2027');

  return (
    <section className="surface-obsidian py-20 md:py-24 border-b border-[var(--border-dark)]">
      <div className="container-editorial space-y-14">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                Verified Footprint
              </p>
              <h2
                className="font-display font-extrabold text-white mt-2"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Historical Legacy &amp; 2027 Status
              </h2>
            </div>
            <p className="text-sm text-[var(--text-light-muted)] max-w-md">
              Verified historical numbers from Editions 1–5 are separated cleanly from upcoming 2027 metrics.
            </p>
          </div>
        </RevealText>

        {/* Historical Metrics */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)]">
              Editions 1–5 Track Record (2022–2026)
            </span>
            <span className="h-px flex-1 bg-[var(--border-dark)]" aria-hidden="true" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {historical.map((stat) => (
              <div
                key={stat.id}
                className="p-6 sm:p-8 rounded-xl border border-[var(--border-dark)] bg-[var(--bg-charcoal)] flex flex-col justify-between"
              >
                <div>
                  <div className="font-display font-extrabold text-4xl sm:text-5xl text-white">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      fallbackText={stat.displayFallback}
                    />
                  </div>
                  <div className="font-semibold text-base text-[var(--brand-gold)] mt-2">
                    {stat.label}
                  </div>
                </div>
                <p className="text-xs text-[var(--text-light-muted)] mt-4 leading-relaxed">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2027 Edition Metrics */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
              6th Edition (2027) — Live Status
            </span>
            <span className="h-px flex-1 bg-[var(--border-dark)]" aria-hidden="true" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {upcoming2027.map((stat) => (
              <div
                key={stat.id}
                className="p-6 rounded-xl border border-dashed border-[var(--border-dark-strong)] bg-white/[0.02]"
              >
                <div className="font-display font-bold text-2xl sm:text-3xl text-white">
                  {stat.displayFallback}
                </div>
                <div className="font-semibold text-sm text-[var(--brand-accent)] mt-1.5">
                  {stat.label}
                </div>
                <p className="text-xs text-[var(--text-light-muted)] mt-3 leading-relaxed">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
