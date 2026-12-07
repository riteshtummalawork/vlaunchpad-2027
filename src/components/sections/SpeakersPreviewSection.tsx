import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SPEAKERS_AND_JURY } from '@/data/speakers';
import { SectionHead } from '@/components/ui/SectionHead';

/** DESIGN.md §5.5: a photo frame only when a photo exists; otherwise the name itself is the visual. */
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
        <ul className="grid md:grid-cols-2 md:gap-x-10 list-none p-0 m-0 border-t border-[var(--rule)]">
          {SPEAKERS_AND_JURY.profiles.map((person) => (
            <li key={person.id} className="py-5 md:py-7 border-b border-[var(--rule)] flex items-center gap-5">
              {person.photoSrc && (
                <div className="media w-20 sm:w-24 aspect-[4/5] shrink-0">
                  <img src={person.photoSrc} alt="" loading="lazy" />
                </div>
              )}
              <div>
                <h3 className="list-line">{person.name}</h3>
                <p className="mt-1 text-[var(--muted)]">{person.organisation}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
