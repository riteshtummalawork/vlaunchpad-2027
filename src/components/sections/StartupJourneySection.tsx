import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STARTUP_JOURNEY } from '@/data/competition';
import { SectionHead } from '@/components/ui/SectionHead';

export function StartupJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STARTUP_JOURNEY[activeIndex];

  return (
    <section className="panel">
      <div className="panel-inner">
        <SectionHead
          title="The six-stage startup journey"
          actions={
            <Link to="/competition" className="btn btn-ghost">
              Competition and tracks
            </Link>
          }
        />

        <div className="grid lg:grid-cols-12 gap-3">
          <div className="lg:col-span-5 flex flex-col gap-1" role="tablist" aria-label="Startup journey stages">
            {STARTUP_JOURNEY.map((stage, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`touch-target w-full text-left px-5 py-4 rounded-[var(--radius-md)] flex items-baseline gap-4 transition-colors duration-150 ${
                    selected ? 'bg-[var(--ink)] text-[var(--on-dark)]' : 'hover:bg-[var(--stone)]'
                  }`}
                >
                  <span className={`tabular text-sm ${selected ? 'text-[var(--on-dark-muted)]' : 'text-[var(--muted)]'}`}>
                    {stage.step}
                  </span>
                  <span className="flex-1 font-semibold text-lg md:text-xl tracking-[-0.02em] leading-snug">{stage.title}</span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="lg:col-span-7 card card-stone p-6 sm:p-10 flex flex-col justify-between gap-10 min-h-[340px]">
            <div className="flex flex-col gap-4">
              <span className="chip self-start text-[var(--muted)]">{current.dateStatus}</span>
              <h3 className="list-line">
                {current.title}
              </h3>
              <p className="lead text-[var(--muted)] max-w-[52ch]">{current.summary}</p>
            </div>
            <Link to="/eligibility" className="text-link self-start inline-flex items-center min-h-[44px]">
              Check eligibility and rules
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
