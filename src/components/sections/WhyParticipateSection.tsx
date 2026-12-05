import { EVENT_CONFIG } from '@/data/event';
import { RevealText } from '@/components/animations/RevealText';

export function WhyParticipateSection() {
  return (
    <section className="surface-obsidian py-20 md:py-28 border-b border-[var(--border-dark)]">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-4">
            <RevealText>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                Why Participate
              </p>
              <h2
                className="font-display font-extrabold text-white mt-2"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Built for serious student founders.
              </h2>
              <p className="text-[var(--text-light-muted)] text-sm sm:text-base leading-relaxed mt-4">
                Every stage is structured to convert promising concepts into investor-ready ventures—balancing mentorship, prototype rigour, and national visibility.
              </p>
            </RevealText>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border-dark)] border-t border-b border-[var(--border-dark)]">
            {EVENT_CONFIG.whyParticipate.map((item) => (
              <div
                key={item.id}
                className="py-7 grid gap-4 sm:grid-cols-12 sm:items-start"
              >
                <div className="sm:col-span-2 font-mono-tech text-sm text-[var(--brand-accent)]">
                  {item.index}
                </div>
                <div className="sm:col-span-10 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-xl text-white">
                      {item.title}
                    </h3>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-[var(--border-dark-strong)] text-[var(--text-light-muted)]">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-light-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
