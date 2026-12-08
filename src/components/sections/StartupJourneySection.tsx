import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { STARTUP_JOURNEY } from '@/data/competition';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * DESIGN.md §5.7: six stages on one timeline. Hovering, focusing or tapping a stage
 * expands it in place (wider on desktop, taller on phones) to show its details.
 */
export function StartupJourneySection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="panel" aria-labelledby="journey-heading">
      <div className="panel-inner">
        <SectionHead
          id="journey-heading"
          title="The six-stage startup journey"
          actions={
            <Link to="/competition" className="text-link inline-flex items-center min-h-[44px]">
              Competition and tracks
            </Link>
          }
        />
        <ol
          className="relative list-none p-0 m-0 flex flex-col lg:flex-row gap-y-5 lg:gap-x-6"
          onMouseLeave={() => setActive(null)}
        >
          {/* The line the dots sit on: horizontal on desktop, vertical on phones. */}
          <span aria-hidden="true" className="absolute bg-[var(--rule-strong)] left-[13px] top-2 bottom-2 w-px lg:left-0 lg:right-0 lg:top-[13px] lg:bottom-auto lg:w-auto lg:h-px" />
          {STARTUP_JOURNEY.map((stage, idx) => {
            const open = active === idx;
            return (
              <li
                key={stage.step}
                onMouseEnter={() => setActive(idx)}
                style={{ '--grow': open ? 2.6 : 1 } as CSSProperties}
                className="relative min-w-0 lg:[flex:var(--grow)_1_0%] transition-[flex-grow] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`stage-detail-${stage.step}`}
                  onFocus={(event) => {
                    /* Keyboard focus opens; a tap's focus is handled by onClick so it doesn't open then close. */
                    if (event.currentTarget.matches(':focus-visible')) setActive(idx);
                  }}
                  onClick={() => setActive(open ? null : idx)}
                  className="w-full text-left flex lg:flex-col gap-4 lg:gap-5 rounded-[var(--radius-sm)]"
                >
                  <span
                    className={`relative z-10 shrink-0 w-[27px] h-[27px] rounded-full text-[13px] font-semibold tabular flex items-center justify-center text-[var(--on-dark)] transition-colors duration-200 ${
                      open ? 'bg-[var(--accent)]' : 'bg-[var(--ink)]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="block">
                    <span className="block text-[17px] font-semibold leading-snug tracking-[-0.01em]">{stage.title}</span>
                    <span className="block mt-1 text-[length:var(--text-caption)] text-[var(--muted)] tabular">{stage.dateStatus}</span>
                  </span>
                </button>
                <div
                  id={`stage-detail-${stage.step}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-3 pl-[43px] lg:pl-0 max-w-[42ch]">
                      <p className="text-[15px] leading-relaxed text-[var(--muted)]">{stage.summary}</p>
                      <p className="mt-2 text-[length:var(--text-caption)] font-medium text-[var(--ink)]">{stage.deliverable}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
