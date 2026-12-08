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
        title="Startup Mentors"
        subtitle={MENTORS_CONFIG.announcementNote}
        breadcrumbLabel="Mentors"
      />

      <section className="surface-paper py-16 border-b border-[var(--border-light)]">
        <div className="container-editorial grid gap-6 md:grid-cols-3">
          {MENTORS_CONFIG.mentorshipTracks.map((track, idx) => (
            <div
              key={track.id}
              className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--brand-gold)]">
                <Compass className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                <span>Clinic 0{idx + 1}</span>
              </div>
              <h2 className="font-display font-bold text-xl text-[var(--text-dark)]">{track.title}</h2>
              <p className="text-sm text-[var(--text-dark-muted)]">{track.focus}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-stone py-20 md:py-24">
        <div className="container-editorial space-y-8">
          <h2 className="font-display font-semibold text-3xl text-[var(--text-dark)]">
            2027 Mentor Cohort
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {MENTORS_CONFIG.mentors.map((mentor) => (
              <article
                key={mentor.id}
                className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-6 space-y-4"
              >
                {mentor.photoSrc ? (
                  <div className="aspect-[16/10] rounded-[var(--radius-md)] overflow-hidden">
                    <img src={mentor.photoSrc} alt={mentor.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="pb-4 border-b border-[var(--border-light)] flex items-center justify-between text-[var(--text-dark-muted)]">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-medium">To Be Announced</span>
                  </div>
                )}
                <div>
                  <div className="text-xs font-semibold text-[var(--brand-accent)]">
                    {mentor.domain}
                  </div>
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
