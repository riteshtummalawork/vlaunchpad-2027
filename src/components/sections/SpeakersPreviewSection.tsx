import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SPEAKERS_AND_JURY } from '@/data/speakers';
import { RevealText } from '@/components/animations/RevealText';

export function SpeakersPreviewSection() {
  if (!EVENT_CONFIG.visibility.showSpeakers) return null;

  return (
    <section className="surface-ivory py-20 md:py-28 border-b border-[var(--border-light)]">
      <div className="container-editorial space-y-12">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-accent)]">
                Speakers &amp; Jury
              </p>
              <h2
                className="font-display font-extrabold text-[var(--text-dark)] mt-2"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Founders, Investors &amp; Evaluators
              </h2>
              <p className="text-[var(--text-dark-muted)] mt-3 text-sm sm:text-base">
                {SPEAKERS_AND_JURY.announcementNote}
              </p>
            </div>
            <Link
              to="/speakers"
              className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-light-strong)] text-sm font-semibold text-[var(--text-dark)] hover:bg-[var(--text-dark)] hover:text-white transition-colors shrink-0"
            >
              <span>Speakers &amp; Jury Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealText>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SPEAKERS_AND_JURY.profiles.map((person) => (
            <article
              key={person.id}
              className="rounded-2xl border border-[var(--border-light)] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] rounded-xl bg-[var(--bg-ivory-warm)] border border-[var(--border-light)] flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                  {person.photoSrc ? (
                    <img
                      src={person.photoSrc}
                      alt={person.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <UserCheck className="w-8 h-8 text-[var(--text-dark-muted)] mb-2" aria-hidden="true" />
                      <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-dark-muted)]">
                        {person.announced ? 'Confirmed' : 'To Be Announced'}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-5 space-y-1.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--brand-accent)]">
                    {person.roleType}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[var(--text-dark)]">
                    {person.name}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-dark-muted)]">
                    {person.designation}
                  </p>
                  <p className="text-xs text-[var(--text-dark-muted)]">{person.organisation}</p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--border-light)] font-mono-tech text-[11px] text-[var(--text-dark-muted)]">
                Focus: {person.domain}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
