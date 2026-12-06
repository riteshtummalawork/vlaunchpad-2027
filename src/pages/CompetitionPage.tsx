import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPETITION_TRACKS, STARTUP_JOURNEY } from '@/data/competition';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export default function CompetitionPage() {
  const [selectedTrackId, setSelectedTrackId] = useState(COMPETITION_TRACKS[0].id);
  const activeTrack = COMPETITION_TRACKS.find((t) => t.id === selectedTrackId) ?? COMPETITION_TRACKS[0];

  usePageMeta({
    title: 'Competition & Tracks',
    description:
      'Explore the five venture tracks and six-stage startup pitching competition structure of V-LaunchPad 2027.',
    path: '/competition',
  });

  return (
    <>
      <PageHeader
        title="Competition & Tracks"
        subtitle="Five sector-focused tracks engineered to evaluate real-world feasibility, technical depth, and scalable venture models."
        breadcrumbLabel="Competition & Tracks"
      />

      <section className="surface-paper py-20 md:py-24 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-10">
          <h2 className="font-display font-extrabold text-3xl text-[var(--text-dark)]">
            Five Core Venture Tracks
          </h2>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {COMPETITION_TRACKS.map((track) => {
                const active = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrackId(track.id)}
                    className={`touch-target text-left px-5 py-4 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-[var(--text-dark)] text-[var(--text-on-accent)] border-[var(--text-dark)]'
                        : 'bg-[var(--bg-white)] text-[var(--text-dark)] border-[var(--border-light)] hover:border-[var(--border-light-strong)]'
                    }`}
                  >
                    <div>
                      <div
                        className={`font-mono-tech text-[11px] ${
                          active ? 'text-[var(--text-footer-muted)]' : 'text-[var(--brand-accent)]'
                        }`}
                      >
                        {track.code}
                      </div>
                      <div className="font-display font-bold text-base sm:text-lg mt-0.5">
                        {track.name}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${active ? 'text-[var(--text-on-accent)]' : 'opacity-40'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[var(--bg-white)] text-[var(--text-dark)] p-7 sm:p-10 border border-[var(--border-light)] flex flex-col justify-between">
              <div className="space-y-5">
                <span className="text-xs font-semibold text-[var(--brand-accent)]">
                  {activeTrack.code} Track Specification
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-[var(--text-dark)]">
                  {activeTrack.name}
                </h3>
                <p className="text-[var(--text-dark-muted)] text-base sm:text-lg leading-relaxed">
                  {activeTrack.description}
                </p>

                <div className="pt-3">
                  <div className="text-xs font-medium text-[var(--text-dark-muted)] mb-3">
                    Representative Domains
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeTrack.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-3.5 py-2 rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] text-sm font-medium text-[var(--text-dark)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/eligibility"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-accent)] hover:underline"
                >
                  <span>Review Eligibility &amp; Judging Rubric</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <RegistrationButton size="sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-stone py-20 md:py-24">
        <div className="container-editorial space-y-8">
          <h2 className="font-display font-extrabold text-3xl text-[var(--text-dark)]">
            Six-Stage Evaluation Pipeline
          </h2>

          <div className="divide-y divide-[var(--border-light)] border-t border-b border-[var(--border-light)] bg-[var(--bg-white)] rounded-xl px-6">
            {STARTUP_JOURNEY.map((stage) => (
              <div
                key={stage.step}
                className="py-6 grid gap-4 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-2 text-xs font-semibold text-[var(--brand-accent)]">
                  {stage.code} ({stage.phase})
                </div>
                <div className="md:col-span-3 font-display font-bold text-xl text-[var(--text-dark)]">
                  {stage.title}
                </div>
                <div className="md:col-span-5 text-sm text-[var(--text-dark-muted)]">
                  {stage.summary}
                </div>
                <div className="md:col-span-2 md:text-right text-xs font-medium text-[var(--brand-gold)]">
                  {stage.dateStatus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
