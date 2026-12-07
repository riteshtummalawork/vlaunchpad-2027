import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SPEAKERS_AND_JURY } from '@/data/speakers';
import { SectionHead } from '@/components/ui/SectionHead';

function initials(name: string) {
  return name
    .replace(/^(Dr|Mr|Ms|Mrs|Prof|Sri|Smt)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function SpeakersPreviewSection() {
  if (!EVENT_CONFIG.visibility.showSpeakers) return null;

  return (
    <section className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Speakers and jury"
          title="Founders, investors and evaluators"
          intro={<p className="text-[var(--muted)]">{SPEAKERS_AND_JURY.announcementNote}</p>}
          actions={
            <Link to="/speakers" className="btn btn-outline">
              Speakers and jury page
            </Link>
          }
        />

        <div className="rule-grid sm:grid-cols-2 lg:grid-cols-4">
          {SPEAKERS_AND_JURY.profiles.map((person) => (
            <article key={person.id} className="flex flex-col">
              {person.photoSrc ? (
                <div className="tinted aspect-[4/5] border-b border-[var(--ink)]">
                  <img src={person.photoSrc} alt={person.name} loading="lazy" />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="aspect-[4/5] border-b border-[var(--ink)] bg-[var(--stone)] flex items-center justify-center font-display text-6xl text-[var(--muted)]"
                >
                  {initials(person.name)}
                </div>
              )}
              <div className="p-5 sm:p-6 flex flex-col gap-1 flex-1">
                <p className="text-sm text-[var(--muted)]">
                  {person.roleType}
                  {person.announced ? '' : ', to be announced'}
                </p>
                <h3 className="font-display text-xl text-[var(--ink)]">{person.name}</h3>
                <p className="text-sm font-medium text-[var(--ink)]">{person.designation}</p>
                <p className="text-sm text-[var(--muted)]">{person.organisation}</p>
                <p className="mt-auto pt-4 text-sm text-[var(--muted)]">Focus: {person.domain}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
