import { Link } from 'react-router-dom';
import { ArrowRight, UserCheck } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SPEAKERS_AND_JURY } from '@/data/speakers';
import { RevealText } from '@/components/animations/RevealText';

export function SpeakersPreviewSection() {
  if (!EVENT_CONFIG.visibility.showSpeakers) return null;

  return (
    <section className="surface-paper py-20 md:py-24 border-b border-[var(--border-light)]">
      <div className="container-editorial space-y-12">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <h2
                className="font-display font-extrabold text-[var(--text-dark)]"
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
              className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] text-sm font-semibold text-[var(--text-dark)] hover:bg-[var(--text-dark)] hover:text-[var(--text-on-accent)] transition-colors shrink-0"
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
              className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-white)] p-6 flex flex-col justify-between"
            >
              <div>
                {person.photoSrc ? (
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5">
                    <img
                      src={person.photoSrc}
                      alt={person.name}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="pb-4 mb-4 border-b border-[var(--border-light)] flex items-center justify-between text-[var(--text-dark-muted)]">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-medium">
                      {person.announced ? 'Confirmed' : 'To Be Announced'}
                    </span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--brand-accent)]">
                    {person.roleType}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[var(--text-dark)]">
                    {person.name}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-dark-muted)]">
                    {person.designation}
                  </p>
                  <p className="text-xs text-[var(--text-dark-muted)]">{person.organisation}</p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--border-light)] text-xs text-[var(--text-dark-muted)]">
                Focus: {person.domain}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
