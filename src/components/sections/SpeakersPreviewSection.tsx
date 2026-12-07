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
    <section className="panel">
      <div className="panel-inner">
        <SectionHead
          title="Founders, investors and evaluators"
          actions={
            <Link to="/speakers" className="btn btn-ghost">
              Speakers and jury
            </Link>
          }
        />
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0">
          {SPEAKERS_AND_JURY.profiles.map((person) => (
            <li key={person.id} className="flex flex-col gap-3">
              <div className="media aspect-[4/5]">
                {person.photoSrc ? (
                  <img src={person.photoSrc} alt={person.name} loading="lazy" />
                ) : (
                  <div aria-hidden="true" className="w-full h-full flex items-center justify-center text-6xl font-semibold tracking-[-0.04em] text-[var(--muted)]">
                    {initials(person.name)}
                  </div>
                )}
              </div>
              <div className="px-1">
                <h3 className="font-semibold leading-snug">{person.name}</h3>
                <p className="text-sm text-[var(--muted)]">{person.organisation}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
