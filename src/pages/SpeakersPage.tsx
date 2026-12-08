import { useState } from 'react';
import { UserCheck } from 'lucide-react';
import { SPEAKERS_AND_JURY } from '@/data/speakers';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function SpeakersPage() {
  const [filter, setFilter] = useState<'All' | 'Keynote Speaker' | 'Jury Member'>('All');

  usePageMeta({
    title: 'Speakers & Jury',
    description:
      'Keynote speakers, venture investors, and national jury evaluators for V-LaunchPad 2027, 6th Edition.',
    path: '/speakers',
  });

  const filtered = SPEAKERS_AND_JURY.profiles.filter((p) =>
    filter === 'All' ? true : p.roleType === filter
  );

  return (
    <>
      <PageHeader
        title="Speakers & Jury"
        subtitle={SPEAKERS_AND_JURY.announcementNote}
        breadcrumbLabel="Speakers & Jury"
      />

      <section className="surface-paper py-20 md:py-24">
        <div className="container-editorial space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter speakers and jury">
              {(['All', 'Keynote Speaker', 'Jury Member'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`touch-target px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                    filter === tab
                      ? 'bg-[var(--text-dark)] text-[var(--text-on-accent)]'
                      : 'bg-[var(--bg-white)] border border-[var(--border-light)] text-[var(--text-dark)] hover:border-[var(--text-dark)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-[var(--brand-accent)]">
              {SPEAKERS_AND_JURY.isAnnounced ? 'Confirmed Lineup' : 'Lineup Announcement Upcoming'}
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((person) => (
              <article
                key={person.id}
                className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-6 flex flex-col justify-between"
              >
                <div>
                  {person.photoSrc ? (
                    <div className="aspect-[16/10] rounded-[var(--radius-md)] overflow-hidden mb-5">
                      <img src={person.photoSrc} alt={person.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="pb-4 mb-4 border-b border-[var(--border-light)] flex items-center justify-between text-[var(--text-dark-muted)]">
                      <UserCheck className="w-5 h-5" aria-hidden="true" />
                      <span className="text-xs font-medium">To Be Announced</span>
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-semibold text-[var(--brand-accent)]">
                      {person.roleType}
                    </div>
                    <h2 className="font-display font-bold text-xl text-[var(--text-dark)] mt-1">
                      {person.name}
                    </h2>
                    <p className="text-sm font-medium text-[var(--text-dark)] mt-1">{person.designation}</p>
                    <p className="text-xs text-[var(--text-dark-muted)]">{person.organisation}</p>
                    <p className="text-sm text-[var(--text-dark-muted)] mt-3 leading-relaxed">
                      {person.bio}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-light)] text-xs text-[var(--text-dark-muted)]">
                  Domain: {person.domain}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
