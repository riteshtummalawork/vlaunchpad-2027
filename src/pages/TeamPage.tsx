import { Users } from 'lucide-react';
import { TEAM_CONFIG } from '@/data/team';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function TeamPage() {
  usePageMeta({
    title: 'Organising Team',
    description:
      'University leadership, faculty coordinators, and organising committee powering V-LaunchPad 2027 at VIT-AP University.',
    path: '/team',
  });

  const visibleCategories = TEAM_CONFIG.categories.filter((c) => c.confirmed);

  return (
    <>
      <PageHeader
        title="Organising Team"
        breadcrumbLabel="Organising Team"
      />

      <section className="surface-paper py-[var(--section-y)]">
        <div className="container-editorial space-y-12">
          <div className="space-y-14">
            {visibleCategories.map((cat) => (
              <div key={cat.id} className="space-y-6">
                <div className="border-b border-[var(--border-light)] pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text-dark)]">
                      {cat.label}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[var(--brand-accent)]">
                    {cat.confirmed ? 'Active Structure' : 'Roster To Be Announced'}
                  </span>
                </div>

                {cat.members.length === 0 ? (
                  <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--border-light-strong)] bg-[var(--bg-white)] p-7 flex items-center gap-4 text-[var(--text-dark-muted)]">
                    <Users className="w-6 h-6 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                    <p className="text-sm">
                      Confirmed {cat.label.toLowerCase()} members and portraits for the 2027 edition will be published here once officially appointed.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.members.map((member) => (
                      <article
                        key={member.id}
                        className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-5 flex items-center gap-5"
                      >
                        <div className="w-28 aspect-[4/5] rounded-[var(--radius-md)] bg-[var(--bg-stone)] border border-[var(--border-light)] flex items-center justify-center shrink-0 overflow-hidden">
                          {member.photoSrc ? (
                            <img
                              src={member.photoSrc}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Users className="w-9 h-9 text-[var(--text-dark-muted)]" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-lg text-[var(--text-dark)]">
                            {member.name}
                          </h3>
                          <p className="text-sm font-medium text-[var(--brand-accent)]">{member.role}</p>
                          <p className="text-xs text-[var(--text-dark-muted)] mt-0.5">
                            {member.department}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
