import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

export function StatsSection() {
  const historical = EVENT_CONFIG.stats.filter((s) => s.scope === 'historical');
  const upcoming2027 = EVENT_CONFIG.stats.filter((s) => s.scope === 'edition-2027');

  return (
    <section className="panel panel-dark">
      <div className="panel-inner">
        <SectionHead
          dark
          title="Five editions in"
          actions={
            <Link to="/previous-editions" className="btn btn-light">
              See past editions
            </Link>
          }
        />
        <dl className="grid sm:grid-cols-3 gap-x-10 gap-y-8 m-0">
          {historical.map((stat) => (
            <div key={stat.id}>
              <dd className="m-0 tabular font-semibold leading-none tracking-[-0.045em]" style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}>
                {stat.value === null ? stat.displayFallback : `${stat.value}${stat.suffix ?? ''}`}
              </dd>
              <dt className="mt-3 text-[var(--on-dark-muted)]">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <dl className="mt-14 pt-8 border-t border-[var(--border-footer)] grid sm:grid-cols-3 gap-x-10 gap-y-6 m-0">
          {upcoming2027.map((stat) => (
            <div key={stat.id}>
              <dd className="m-0 h3 tabular">{stat.displayFallback}</dd>
              <dt className="mt-1 text-sm text-[var(--on-dark-muted)]">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
