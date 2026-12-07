import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

export function WhyParticipateSection() {
  return (
    <section className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Why participate"
          title="Built for serious student founders"
          intro={
            <p className="text-[var(--muted)]">
              Every stage converts promising concepts into investor-ready ventures through mentorship, prototype
              rigour, and national visibility.
            </p>
          }
        />

        <div className="rule-grid md:grid-cols-2">
          {EVENT_CONFIG.whyParticipate.map((item) => (
            <div key={item.id} className="p-6 sm:p-8 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3 text-sm text-[var(--muted)]">
                <span className="tabular">{item.index}</span>
                <span>{item.status}</span>
              </div>
              <h3 className="font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h3)' }}>
                {item.title}
              </h3>
              <p className="text-[var(--muted)] max-w-[52ch]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
