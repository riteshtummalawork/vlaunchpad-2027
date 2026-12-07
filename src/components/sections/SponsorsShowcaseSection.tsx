import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SPONSORS_CONFIG } from '@/data/sponsors';
import { SectionHead } from '@/components/ui/SectionHead';

export function SponsorsShowcaseSection() {
  if (!EVENT_CONFIG.visibility.showSponsors) return null;

  return (
    <section className="panel">
      <div className="panel-inner">
        <SectionHead
          title="Partners"
          actions={
            <Link to="/sponsors" className="btn btn-ghost">
              Become a sponsor
            </Link>
          }
        />
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0">
          {SPONSORS_CONFIG.sponsors.map((sponsor) => (
            <li key={sponsor.id} className="card card-stone p-5 sm:p-6 min-h-[160px] flex flex-col justify-between gap-4">
              <p className="text-sm text-[var(--muted)]">{sponsor.category}</p>
              {sponsor.logoSrc ? (
                <img src={sponsor.logoSrc} alt={sponsor.name} loading="lazy" className="h-12 w-auto object-contain self-start" />
              ) : (
                <p className="h3">{sponsor.name}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
