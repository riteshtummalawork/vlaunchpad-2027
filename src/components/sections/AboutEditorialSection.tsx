import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { COMPETITION_TRACKS } from '@/data/competition';
import { CountUp } from '@/components/ui/CountUp';

/* DESIGN.md §5.6: official figures only (no "proposed" values). Two from the stats data, one counted from the tracks. */
const FIGURE_IDS = ['editions-completed', 'edition5-registrations'];

export function AboutEditorialSection() {
  const figures = [
    ...FIGURE_IDS.map((id) => EVENT_CONFIG.stats.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ id: s.id, value: s.value === null ? s.displayFallback : `${s.value}${s.suffix ?? ''}`, label: s.label })),
    { id: 'tracks', value: String(COMPETITION_TRACKS.length), label: 'Venture Tracks (2027)' },
  ];

  return (
    <section aria-labelledby="about-heading" className="panel">
      <div className="panel-inner">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-10 md:pb-12">
          <h2 id="about-heading" className="h2 max-w-[24ch]">
            Where campus ideas meet venture discipline
          </h2>
          <Link to="/about" className="text-link inline-flex items-center min-h-[44px] shrink-0">
            About V-LaunchPad
          </Link>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-3 border-t border-[var(--rule)] m-0">
          {figures.map((stat) => (
            <div key={stat.id} className="pt-6 sm:pt-8 pb-2 sm:pr-8 sm:[&:not(:first-child)]:pl-8 sm:[&:not(:first-child)]:border-l border-[var(--rule)]">
              <dd className="m-0 tabular font-semibold leading-none tracking-[-0.03em]" style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}>
                <CountUp value={stat.value} />
              </dd>
              <dt className="mt-3 text-[15px] text-[var(--muted)]">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
