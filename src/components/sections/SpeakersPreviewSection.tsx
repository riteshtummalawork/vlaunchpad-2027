import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SPEAKERS_AND_JURY } from '@/data/speakers';
import { SectionHead } from '@/components/ui/SectionHead';

/**
 * DESIGN.md §5.5: photo cards. Until a photo is added (photoSrc in src/data/speakers.ts,
 * file in public/assets/speakers/<id>.jpg) the frame shows a quiet portrait glyph.
 */
export function SpeakersPreviewSection() {
  if (!EVENT_CONFIG.visibility.showSpeakers) return null;

  const people = SPEAKERS_AND_JURY.profiles.slice(0, 4);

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
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 list-none p-0 m-0">
          {people.map((person) => (
            <li key={person.id}>
              <div className="media aspect-[4/5]">
                {person.photoSrc ? (
                  <img src={person.photoSrc} alt={person.name} loading="lazy" decoding="async" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <User className="w-1/3 h-1/3 text-[var(--rule-strong)]" strokeWidth={1.25} />
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em]">{person.name}</h3>
              <p className="mt-1 text-[15px] text-[var(--muted)]">{person.organisation}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
