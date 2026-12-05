import { Compass, UserCheck } from 'lucide-react';
import { MENTORS_CONFIG } from '@/data/speakers';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function MentorsPage() {
  usePageMeta({
    title: 'Mentors',
    description:
      'Startup mentors, VSB faculty advisors, and IIEC specialists guiding shortlisted teams at V-LaunchPad 2027.',
    path: '/mentors',
  });

  return (
    <>
      <PageHeader
        eyebrow="Stage 04 · Validation Clinics"
        title="Startup"
        italicWord="Mentors"
        subtitle={MENTORS_CONFIG.announcementNote}
        breadcrumbLabel="Mentors"
      />

      <section className="surface-charcoal py-16 border-b border-[var(--border-dark)]">
        <div className="container-editorial grid gap-6 md:grid-cols-3">
          {MENTORS_CONFIG.mentorshipTracks.map((track, idx) => (
            <div
              key={track.id}
              className="rounded-xl border border-[var(--border-dark)] bg-[var(--bg-obsidian)] p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--brand-gold)]">
                <Compass className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                <span>CLINIC 0{idx + 1}</span>
              </div>
              <h2 className="font-display font-bold text-xl text-white">{track.title}</h2>
              <p className="text-sm text-[var(--text-light-muted)]">{track.focus}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-ivory py-20 md:py-24">
        <div className="container-editorial space-y-8">
          <h2 className="font-display font-extrabold text-3xl text-[var(--text-dark)]">
            2027 Mentor Cohort
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {MENTORS_CONFIG.mentors.map((mentor) => (
              <article
                key={mentor.id}
                className="rounded-2xl border border-[var(--border-light)] bg-white p-6 space-y-4"
              >
                <div className="aspect-[16/10] rounded-xl bg-[var(--bg-ivory-warm)] border border-[var(--border-light)] flex flex-col items-center justify-center">
                  {mentor.photoSrc ? (
                    <img src={mentor.photoSrc} alt={mentor.name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <>
                      <UserCheck className="w-7 h-7 text-[var(--text-dark-muted)] mb-2" aria-hidden="true" />
                      <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--text-dark-muted)]">
                        To Be Announced
                      </span>
                    </>
                  )}
                </div>
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--brand-accent)]">
                    {mentor.domain}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--text-dark)] mt-1">
                    {mentor.name}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-dark)] mt-1">{mentor.designation}</p>
                  <p className="text-xs text-[var(--text-dark-muted)]">{mentor.organisation}</p>
                  <p className="text-sm text-[var(--text-dark-muted)] mt-3">{mentor.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
