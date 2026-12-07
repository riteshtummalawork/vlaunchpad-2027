import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STARTUP_JOURNEY } from '@/data/competition';
import { SectionHead } from '@/components/ui/SectionHead';

export function StartupJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STARTUP_JOURNEY[activeIndex];

  return (
    <section className="surface-stone section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Startup journey"
          title="The six-stage startup journey"
          actions={
            <Link to="/competition" className="btn btn-outline">
              Explore competition and tracks
            </Link>
          }
        />

        <div className="grid lg:grid-cols-12 border-2 border-[var(--ink)] bg-[var(--paper)]">
          <div
            className="lg:col-span-5 flex flex-col lg:border-r-2 border-b-2 lg:border-b-0 border-[var(--ink)]"
            role="tablist"
            aria-label="Startup journey stages"
          >
            {STARTUP_JOURNEY.map((stage, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`touch-target w-full text-left px-5 py-4 flex items-baseline gap-4 ${
                    idx > 0 ? 'border-t border-[var(--ink)]' : ''
                  } ${
                    selected
                      ? 'bg-[var(--ink)] text-[var(--paper)]'
                      : 'text-[var(--ink)] hover:bg-[var(--stone)]'
                  }`}
                >
                  <span className={`font-display text-xl tabular ${selected ? '' : 'text-[var(--accent)]'}`}>
                    {stage.step}
                  </span>
                  <span className="flex-1 font-display text-lg">{stage.title}</span>
                  <span className={`text-sm ${selected ? 'text-[var(--text-footer-muted)]' : 'text-[var(--muted)]'}`}>
                    {stage.phase}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="font-semibold text-[var(--ink)]">
                  {current.code} ({current.phase})
                </span>
                <span className="px-3 py-1 border border-[var(--ink)] text-[var(--ink)]">{current.dateStatus}</span>
              </div>
              <h3 className="font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h2)' }}>
                {current.title}
              </h3>
              <p className="text-[var(--ink)] max-w-[60ch]" style={{ fontSize: 'var(--text-body-lg)' }}>
                {current.summary}
              </p>
            </div>

            <div className="pt-6 border-t-2 border-[var(--ink)] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-sm text-[var(--muted)]">Stage output</p>
                <p className="mt-1 font-semibold text-[var(--ink)]">{current.deliverable}</p>
              </div>
              <Link
                to="/eligibility"
                className="inline-flex items-center min-h-[44px] font-semibold text-[var(--accent)] underline underline-offset-4"
              >
                Check eligibility and rules
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
