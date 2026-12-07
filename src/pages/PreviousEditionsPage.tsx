import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Image as ImageIcon, Trophy } from 'lucide-react';
import { PREVIOUS_EDITIONS, SIXTH_EDITION_HIGHLIGHT } from '@/data/previousEditions';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { RegistrationButton } from '@/components/ui/RegistrationButton';
import { getSafeExternalUrl } from '@/utils/safeUrl';

export default function PreviousEditionsPage() {
  const [selectedEdition, setSelectedEdition] = useState(5);
  const current =
    PREVIOUS_EDITIONS.find((e) => e.editionNumber === selectedEdition) ?? PREVIOUS_EDITIONS[4];
  const safeVideoUrl = getSafeExternalUrl(current.videoUrl);

  usePageMeta({
    title: 'Previous Editions (1 to 5)',
    description:
      'Explore the five-year legacy of V-LaunchPad from 2022 to 2026 and discover the 6th Edition in 2027.',
    path: '/previous-editions',
  });

  return (
    <>
      <PageHeader
        title="Previous Editions"
        subtitle="Trace the evolution of V-LaunchPad across Editions 1 through 5 at VIT-AP University, leading into the 6th Edition in 2027."
        breadcrumbLabel="Previous Editions"
      />

      <section className="surface-paper py-20 md:py-24 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-10">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Select Previous Edition">
            {PREVIOUS_EDITIONS.map((ed) => {
              const active = ed.editionNumber === selectedEdition;
              return (
                <button
                  key={ed.editionNumber}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedEdition(ed.editionNumber)}
                  className={`touch-target px-5 py-3 rounded-[var(--radius-md)] border font-display font-bold text-sm sm:text-base transition-colors ${
                    active
                      ? 'bg-[var(--text-dark)] text-[var(--text-on-accent)] border-[var(--text-dark)]'
                      : 'bg-[var(--bg-white)] text-[var(--text-dark)] border-[var(--border-light)] hover:border-[var(--text-dark)]'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-xs mr-2 ${
                      active ? 'text-[var(--text-footer-muted)]' : 'text-[var(--brand-accent)]'
                    }`}
                  >
                    0{ed.editionNumber}
                  </span>
                  <span>{ed.year}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-7 sm:p-10 grid gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                  {current.editionLabel}
                </span>
                <span className="text-xs text-[var(--text-dark-muted)]">
                  {current.dateDisplay}, {current.venue}
                </span>
              </div>

              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[var(--text-dark)]">
                {current.title}
              </h2>

              <p className="text-[var(--text-dark-muted)] text-base sm:text-lg leading-relaxed">
                {current.description}
              </p>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-semibold text-[var(--text-dark)]">
                  Verified Highlights
                </h3>
                <ul className="space-y-2 pl-5 text-[var(--text-dark-muted)]">
                  {current.highlights.map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border-light)] grid gap-4 sm:grid-cols-3">
                {current.verifiedStats.map((st) => (
                  <div key={st.label} className="p-4 rounded-[var(--radius-md)] bg-[var(--bg-paper)] border border-[var(--border-light)]">
                    <div className="font-display font-bold text-xl text-[var(--text-dark)]">
                      {st.value}
                    </div>
                    <div className="text-xs text-[var(--text-dark-muted)] mt-1">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-stone)] p-6 text-center space-y-3">
                {current.posterSrc ? (
                  <img
                    src={current.posterSrc}
                    alt={`${current.title} Official Poster`}
                    className="w-full h-auto rounded-lg object-contain"
                  />
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-[var(--text-dark-muted)] mb-2" aria-hidden="true" />
                    <p className="font-display font-bold text-base text-[var(--text-dark)]">
                      {current.editionLabel} Poster &amp; Photo Archive
                    </p>
                    <p className="text-xs text-[var(--text-dark-muted)] mt-1 max-w-xs">
                      Official poster and photography assets will appear here once placed in public/assets/editions/.
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-paper)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--brand-accent)]">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>Winners Archive</span>
                </div>
                {current.winners.map((w) => (
                  <div key={w.rank} className="text-sm">
                    <span className="font-semibold text-[var(--text-dark)]">{w.rank}:</span>{' '}
                    <span className="text-[var(--text-dark-muted)]">{w.teamName}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/gallery"
                  className="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-light-strong)] text-sm font-semibold text-[var(--text-dark)] hover:bg-[var(--text-dark)] hover:text-[var(--text-on-accent)] transition-colors"
                >
                  <span>Browse Gallery</span>
                </Link>
                {safeVideoUrl && (
                  <a
                    href={safeVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--brand-accent)] text-[var(--text-on-accent)] text-sm font-semibold"
                  >
                    <span>Watch Highlights</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="edition-2027"
        className="surface-stone py-[var(--section-y)]"
      >
        <div className="container-editorial">
          <div className="rounded-[var(--radius-md)] border border-[var(--border-light-strong)] bg-[var(--bg-white)] p-8 sm:p-12 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent)]/30 text-xs font-semibold text-[var(--brand-accent)]">
                Next Chapter (2027)
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[var(--text-dark)]">
                {SIXTH_EDITION_HIGHLIGHT.title}
              </h2>
              <p className="text-[var(--text-dark-muted)] text-base sm:text-lg leading-relaxed">
                {SIXTH_EDITION_HIGHLIGHT.description}
              </p>
              <ul className="space-y-2 pl-5 text-sm sm:text-base text-[var(--text-dark)]">
                {SIXTH_EDITION_HIGHLIGHT.highlights.map((hl) => (
                  <li key={hl}>{hl}</li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="grid gap-3">
                {SIXTH_EDITION_HIGHLIGHT.verifiedStats.map((st) => (
                  <div
                    key={st.label}
                    className="p-4 rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-paper)] flex items-center justify-between"
                  >
                    <span className="text-xs text-[var(--text-dark-muted)]">
                      {st.label}
                    </span>
                    <span className="font-display font-bold text-lg text-[var(--brand-accent)]">
                      {st.value}
                    </span>
                  </div>
                ))}
              </div>
              <RegistrationButton size="lg" className="w-full" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
