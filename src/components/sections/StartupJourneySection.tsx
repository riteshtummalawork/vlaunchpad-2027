import { Link } from 'react-router-dom';
import { STARTUP_JOURNEY } from '@/data/competition';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * DESIGN.md §5.7: the six stages as one timeline across the full width.
 * Titles and dates only; summaries live on /competition.
 */
export function StartupJourneySection() {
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
        <ol className="relative list-none p-0 m-0 grid grid-cols-1 lg:grid-cols-6 gap-y-6 lg:gap-x-6">
          {/* The line the dots sit on: horizontal on desktop, vertical on phones. */}
          <span aria-hidden="true" className="absolute bg-[var(--rule-strong)] left-[13px] top-2 bottom-2 w-px lg:left-0 lg:right-0 lg:top-[13px] lg:bottom-auto lg:w-auto lg:h-px" />
          {STARTUP_JOURNEY.map((stage) => (
            <li key={stage.step} className="relative flex lg:flex-col gap-4 lg:gap-5">
              <span className="relative z-10 shrink-0 w-[27px] h-[27px] rounded-full bg-[var(--ink)] text-[var(--on-dark)] text-[13px] font-semibold tabular flex items-center justify-center">
                {stage.step}
              </span>
              <div>
                <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em]">{stage.title}</h3>
                <p className="mt-1 text-[length:var(--text-caption)] text-[var(--muted)] tabular">{stage.dateStatus}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
