import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PREVIOUS_EDITIONS, SIXTH_EDITION_HIGHLIGHT } from '@/data/previousEditions';
import { RevealText } from '@/components/animations/RevealText';

export function PreviousEditionsPreview() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section className="surface-stone py-20 md:py-24 border-b border-[var(--border-light)]">
      <div className="container-editorial space-y-10">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-display font-extrabold text-[var(--text-dark)]"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Editions 1 to 5 Archive
            </h2>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll previous editions left"
                className="touch-target inline-flex items-center justify-center rounded-full border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] hover:bg-[var(--bg-paper)] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll previous editions right"
                className="touch-target inline-flex items-center justify-center rounded-full border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-[var(--text-dark)] hover:bg-[var(--bg-paper)] transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/previous-editions"
                className="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--text-dark)] text-[var(--text-on-accent)] text-sm font-semibold hover:bg-[var(--brand-accent)] transition-colors"
              >
                <span>Full Timeline</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealText>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {PREVIOUS_EDITIONS.map((ed) => (
            <article
              key={ed.editionNumber}
              className="snap-start shrink-0 w-[85vw] sm:w-[360px] md:w-[390px] rounded-2xl border border-[var(--border-light)] bg-[var(--bg-white)] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-4">
                  <span className="text-xs font-semibold text-[var(--brand-accent)]">
                    {ed.editionLabel}
                  </span>
                  <span className="font-display font-bold text-2xl text-[var(--text-dark)]">
                    {ed.year}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[var(--text-dark)] mt-5">
                  {ed.title}
                </h3>
                <p className="text-xs font-medium text-[var(--brand-gold)] mt-1">
                  {ed.dateDisplay}
                </p>
                <p className="text-sm text-[var(--text-dark-muted)] mt-4 leading-relaxed">
                  {ed.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-light)] flex flex-wrap gap-2">
                {ed.verifiedStats.map((st) => (
                  <span
                    key={st.label}
                    className="text-xs px-2.5 py-1 rounded bg-[var(--bg-paper)] border border-[var(--border-light)] text-[var(--text-dark)]"
                  >
                    {st.label}: {st.value}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <article className="snap-start shrink-0 w-[85vw] sm:w-[360px] md:w-[400px] rounded-2xl border border-[var(--brand-accent)]/35 bg-[var(--bg-white)] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-4">
                <span className="text-xs font-semibold text-[var(--brand-accent)]">
                  {SIXTH_EDITION_HIGHLIGHT.editionLabel} (Upcoming)
                </span>
                <span className="font-display font-bold text-2xl text-[var(--brand-accent)]">
                  {SIXTH_EDITION_HIGHLIGHT.year}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-[var(--text-dark)] mt-5">
                {SIXTH_EDITION_HIGHLIGHT.title}
              </h3>
              <p className="text-sm text-[var(--text-dark-muted)] mt-4 leading-relaxed">
                {SIXTH_EDITION_HIGHLIGHT.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--border-light)]">
              <Link
                to="/previous-editions#edition-2027"
                className="touch-target inline-flex items-center gap-2 text-xs font-semibold text-[var(--brand-accent)] hover:underline"
              >
                <span>Explore 2027 Chapter</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
