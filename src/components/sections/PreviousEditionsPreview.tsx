import { Link } from 'react-router-dom';
import { PREVIOUS_EDITIONS, SIXTH_EDITION_HIGHLIGHT } from '@/data/previousEditions';
import { SectionHead } from '@/components/ui/SectionHead';

export function PreviousEditionsPreview() {
  const rows = [
    ...PREVIOUS_EDITIONS.map((ed) => ({ key: String(ed.editionNumber), year: ed.year, title: ed.title, label: ed.editionLabel, upcoming: false })),
    { key: 'upcoming', year: SIXTH_EDITION_HIGHLIGHT.year, title: SIXTH_EDITION_HIGHLIGHT.title, label: `${SIXTH_EDITION_HIGHLIGHT.editionLabel}, upcoming`, upcoming: true },
  ].reverse();

  return (
    <section className="panel">
      <div className="panel-inner">
        <SectionHead
          title="Six editions of founders"
          actions={
            <Link to="/previous-editions" className="btn btn-ghost">
              Full timeline
            </Link>
          }
        />
        <ul className="list-none p-0 m-0 border-t border-[var(--rule)]">
          {rows.map((row) => (
            <li key={row.key} className="border-b border-[var(--rule)]">
              <Link
                to={row.upcoming ? '/previous-editions#edition-2027' : '/previous-editions'}
                className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[7rem_1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 sm:py-5 hover:bg-[var(--stone)] rounded-[var(--radius-md)] px-2 -mx-2 transition-colors duration-150"
              >
                <span className={`tabular font-semibold tracking-[-0.03em] text-2xl sm:text-3xl leading-none ${row.upcoming ? 'text-[var(--accent)]' : ''}`}>
                  {row.year}
                </span>
                <span className="list-line">{row.title}</span>
                <span className="col-start-2 sm:col-start-3 text-sm text-[var(--muted)]">{row.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
