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
    <section className="surface-charcoal py-20 md:py-28 border-b border-[var(--border-dark)]">
      <div className="container-editorial space-y-10">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                Five Years of Momentum
              </p>
              <h2
                className="font-display font-extrabold text-white mt-2"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Editions 1–5 Archive
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll previous editions left"
                className="touch-target inline-flex items-center justify-center rounded-full border border-[var(--border-dark-strong)] text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll previous editions right"
                className="touch-target inline-flex items-center justify-center rounded-full border border-[var(--border-dark-strong)] text-white hover:bg-white/10 transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/previous-editions"
                className="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/10 text-white text-sm font-semibold hover:bg-[var(--brand-accent)] transition-colors"
              >
                <span>Full Timeline</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealText>

        {/* Horizontal Timeline Strip */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {PREVIOUS_EDITIONS.map((ed) => (
            <article
              key={ed.editionNumber}
              className="snap-start shrink-0 w-[85vw] sm:w-[360px] md:w-[390px] rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-obsidian)] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-dark)] pb-4">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                    {ed.editionLabel}
                  </span>
                  <span className="font-display font-bold text-2xl text-white">{ed.year}</span>
                </div>

                <h3 className="font-display font-bold text-xl text-white mt-5">{ed.title}</h3>
                <p className="text-xs font-mono-tech text-[var(--brand-gold)] mt-1">
                  {ed.dateDisplay}
                </p>
                <p className="text-sm text-[var(--text-light-muted)] mt-4 leading-relaxed">
                  {ed.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-dark)] flex flex-wrap gap-2">
                {ed.verifiedStats.map((st) => (
                  <span
                    key={st.label}
                    className="font-mono-tech text-[11px] px-2.5 py-1 rounded bg-white/[0.04] border border-[var(--border-dark)] text-[var(--text-light)]"
                  >
                    {st.label}: {st.value}
                  </span>
                ))}
              </div>
            </article>
          ))}

          {/* Upcoming 6th Edition Card */}
          <article className="snap-start shrink-0 w-[85vw] sm:w-[360px] md:w-[400px] rounded-2xl border border-[var(--brand-accent)]/50 bg-[var(--brand-accent-soft)] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--brand-accent)]/30 pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
                  {SIXTH_EDITION_HIGHLIGHT.editionLabel} · Upcoming
                </span>
                <span className="font-display font-bold text-2xl text-[var(--brand-gold)]">
                  {SIXTH_EDITION_HIGHLIGHT.year}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-white mt-5">
                {SIXTH_EDITION_HIGHLIGHT.title}
              </h3>
              <p className="text-sm text-[var(--text-light)] mt-4 leading-relaxed">
                {SIXTH_EDITION_HIGHLIGHT.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[var(--brand-accent)]/30">
              <Link
                to="/previous-editions#edition-2027"
                className="touch-target inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-white hover:text-[var(--brand-gold)]"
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
