import { Link } from 'react-router-dom';
import { PREVIOUS_EDITIONS, SIXTH_EDITION_HIGHLIGHT } from '@/data/previousEditions';
import { SectionHead } from '@/components/ui/SectionHead';

export function PreviousEditionsPreview() {
  return (
    <section className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Archive"
          title="Editions 1 to 5 archive"
          actions={
            <Link to="/previous-editions" className="btn btn-outline">
              Full timeline
            </Link>
          }
        />

        <div className="rule-grid md:grid-cols-2 lg:grid-cols-3">
          {PREVIOUS_EDITIONS.map((ed) => (
            <article key={ed.editionNumber} className="p-6 sm:p-8 flex flex-col">
              <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[var(--ink)]">
                <span className="text-sm font-semibold text-[var(--ink)]">{ed.editionLabel}</span>
                <span className="font-display text-3xl tabular text-[var(--ink)]">{ed.year}</span>
              </div>
              <h3 className="mt-5 font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h3)' }}>
                {ed.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)] tabular">{ed.dateDisplay}</p>
              <p className="mt-4 text-[var(--muted)]">{ed.description}</p>
              <dl className="mt-auto pt-6 grid grid-cols-2 gap-x-4 gap-y-2 m-0 text-sm">
                {ed.verifiedStats.map((st) => (
                  <div key={st.label}>
                    <dt className="text-[var(--muted)]">{st.label}</dt>
                    <dd className="m-0 font-semibold text-[var(--ink)] tabular">{st.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}

          <article className="p-6 sm:p-8 flex flex-col">
            <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[var(--ink)]">
              <span className="text-sm font-semibold text-[var(--accent)]">
                {SIXTH_EDITION_HIGHLIGHT.editionLabel} (upcoming)
              </span>
              <span className="font-display text-3xl tabular text-[var(--accent)]">{SIXTH_EDITION_HIGHLIGHT.year}</span>
            </div>
            <h3 className="mt-5 font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h3)' }}>
              {SIXTH_EDITION_HIGHLIGHT.title}
            </h3>
            <p className="mt-4 text-[var(--muted)]">{SIXTH_EDITION_HIGHLIGHT.description}</p>
            <Link
              to="/previous-editions#edition-2027"
              className="mt-auto pt-6 inline-flex items-center min-h-[44px] font-semibold text-[var(--accent)] underline underline-offset-4"
            >
              Explore the 2027 chapter
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
