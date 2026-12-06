import { EVENT_CONFIG } from '@/data/event';
import { RevealText } from '@/components/animations/RevealText';

export function WhyParticipateSection() {
  return (
    <section className="surface-white py-20 md:py-24 border-b border-[var(--border-light)]">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-4">
            <RevealText>
              <h2
                className="font-display font-extrabold text-[var(--text-dark)]"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Built for serious student founders
              </h2>
              <p className="text-[var(--text-dark-muted)] text-sm sm:text-base leading-relaxed mt-4">
                Every stage converts promising concepts into investor-ready ventures through mentorship, prototype rigour, and national visibility.
              </p>
            </RevealText>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border-light)] border-t border-b border-[var(--border-light)]">
            {EVENT_CONFIG.whyParticipate.map((item) => (
              <div
                key={item.id}
                className="py-7 grid gap-4 sm:grid-cols-12 sm:items-start"
              >
                <div className="sm:col-span-2 font-mono-tech text-sm font-semibold text-[var(--brand-accent)]">
                  {item.index}
                </div>
                <div className="sm:col-span-10 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-xl text-[var(--text-dark)]">
                      {item.title}
                    </h3>
                    <span className="text-xs px-2.5 py-1 rounded border border-[var(--border-light)] bg-[var(--bg-paper)] text-[var(--text-dark-muted)]">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-dark-muted)] leading-relaxed">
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
