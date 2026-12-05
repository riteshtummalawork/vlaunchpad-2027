import { useState } from 'react';
import { Users } from 'lucide-react';
import { TEAM_CONFIG, type TeamCategoryId } from '@/data/team';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function TeamPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | TeamCategoryId>('all');

  usePageMeta({
    title: 'Organising Team',
    description:
      'University leadership, faculty coordinators, and organising committee powering V-LaunchPad 2027 at VIT-AP University.',
    path: '/team',
  });

  const visibleCategories = TEAM_CONFIG.categories.filter((c) =>
    selectedCategory === 'all' ? c.confirmed : c.id === selectedCategory
  );

  return (
    <>
      <PageHeader
        eyebrow="Leadership & Stewardship"
        title="Organising"
        italicWord="Team"
        subtitle={TEAM_CONFIG.announcementNote}
        breadcrumbLabel="Organising Team"
      />

      <section className="surface-ivory py-16 md:py-24">
        <div className="container-editorial space-y-12">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter team categories">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`touch-target px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#0C0E13] text-white'
                  : 'bg-white border border-[var(--border-light)] text-[var(--text-dark)] hover:border-[var(--text-dark)]'
              }`}
            >
              Confirmed Units
            </button>
            {TEAM_CONFIG.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`touch-target px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--brand-accent)] text-white'
                    : 'bg-white border border-[var(--border-light)] text-[var(--text-dark)] hover:border-[var(--text-dark)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="space-y-14">
            {visibleCategories.map((cat) => (
              <div key={cat.id} className="space-y-6">
                <div className="border-b border-[var(--border-light)] pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-dark)]">
                      {cat.label}
                    </h2>
                    <p className="text-sm text-[var(--text-dark-muted)] mt-1">{cat.description}</p>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--brand-accent)]">
                    {cat.confirmed ? 'Active Structure' : 'Roster To Be Announced'}
                  </span>
                </div>

                {cat.members.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[var(--border-light-strong)] bg-white p-7 flex items-center gap-4 text-[var(--text-dark-muted)]">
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
                        className="rounded-2xl border border-[var(--border-light)] bg-white p-6 flex items-center gap-4"
                      >
                        <div className="w-16 h-16 rounded-xl bg-[var(--bg-ivory-warm)] border border-[var(--border-light)] flex items-center justify-center shrink-0 overflow-hidden">
                          {member.photoSrc ? (
                            <img
                              src={member.photoSrc}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Users className="w-6 h-6 text-[var(--text-dark-muted)]" aria-hidden="true" />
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
