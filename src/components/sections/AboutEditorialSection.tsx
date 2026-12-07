import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

/* Ideate, validate, launch is a real sequence, so it keeps its numbers. */
const PILLARS = ['Ideate', 'Validate', 'Launch'];

export function AboutEditorialSection() {
  return (
    <section aria-label="About V-LaunchPad" className="panel">
      <div className="panel-inner">
        <SectionHead
          title="Where campus ideas meet venture discipline"
          intro={<p>{EVENT_CONFIG.description}</p>}
          actions={
            <>
              <Link to="/about" className="btn btn-dark">
                Read the overview
              </Link>
              <Link to="/organisers" className="btn btn-ghost">
                Meet the organisers
              </Link>
            </>
          }
        />
        <ol className="grid sm:grid-cols-3 gap-3 list-none p-0 m-0">
          {PILLARS.map((name, idx) => (
            <li key={name} className="card card-stone p-6 sm:p-8 flex flex-col justify-between min-h-[120px] sm:min-h-[240px]">
              <span className="text-sm font-medium text-[var(--muted)] tabular">{idx + 1}</span>
              <span className="h2">{name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
