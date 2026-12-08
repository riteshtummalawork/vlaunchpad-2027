import { Link } from 'react-router-dom';
import { PREVIOUS_EDITIONS, SIXTH_EDITION_HIGHLIGHT } from '@/data/previousEditions';
import { SectionHead } from '@/components/ui/SectionHead';

/** DESIGN.md §5.7: one strip of years across the full width; titles live on /previous-editions. */
export function PreviousEditionsPreview() {
  const years = [
    ...PREVIOUS_EDITIONS.map((ed) => ({ key: String(ed.editionNumber), year: ed.year, label: ed.editionLabel, upcoming: false })),
    { key: 'upcoming', year: SIXTH_EDITION_HIGHLIGHT.year, label: `${SIXTH_EDITION_HIGHLIGHT.editionLabel}, upcoming`, upcoming: true },
  ].sort((a, b) => Number(a.year) - Number(b.year));

  return (
    <section className="panel" aria-labelledby="editions-heading">
      <div className="panel-inner">
        <SectionHead
          id="editions-heading"
          title="Six editions of founders"
          actions={
            <Link to="/previous-editions" className="text-link inline-flex items-center min-h-[44px]">
              Past editions
            </Link>
          }
        />
        <ol className="grid grid-cols-3 lg:grid-cols-6 border-t border-[var(--rule)] list-none p-0 m-0">
          {years.map((row) => (
            <li key={row.key} className="pt-5 pb-2 pr-4">
              <p className={`tabular font-semibold text-[22px] leading-none tracking-[-0.02em] ${row.upcoming ? 'text-[var(--accent)]' : ''}`}>{row.year}</p>
              <p className="mt-2 text-[length:var(--text-caption)] text-[var(--muted)]">{row.label}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
