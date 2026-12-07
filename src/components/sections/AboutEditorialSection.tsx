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
        {/* DESIGN.md §5.7: the three stages as one line of type (h2 scale), not cards. */}
        <ol className="pt-8 md:pt-10 border-t border-[var(--rule)] flex flex-wrap gap-x-[0.35em] gap-y-2 list-none p-0 m-0 h2">
          {PILLARS.map((name, idx) => (
            <li key={name} className="flex items-start gap-[0.08em]">
              <span className="text-sm font-medium tracking-normal text-[var(--muted)] tabular pt-[0.4em]">{idx + 1}</span>
              <span>{name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
