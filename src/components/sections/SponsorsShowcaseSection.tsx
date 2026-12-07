import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SPONSORS_CONFIG } from '@/data/sponsors';

/** DESIGN.md §5.7: partners as a slim strip of names or logos, no cards. */
export function SponsorsShowcaseSection() {
  if (!EVENT_CONFIG.visibility.showSponsors) return null;

  return (
    <section className="panel" aria-labelledby="partners-heading">
      <div className="panel-inner !py-10 md:!py-14 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 id="partners-heading" className="lead font-semibold">Partners</h2>
          <Link to="/sponsors" className="btn btn-ghost self-start sm:self-auto">
            Become a sponsor
          </Link>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8 list-none p-0 m-0">
          {SPONSORS_CONFIG.sponsors.map((sponsor) => (
            <li key={sponsor.id} className="flex flex-col gap-2">
              {sponsor.logoSrc ? (
                <img src={sponsor.logoSrc} alt={sponsor.name} loading="lazy" className="h-10 w-auto object-contain self-start" />
              ) : (
                <p className="text-xl font-semibold tracking-[-0.02em] leading-tight">{sponsor.name}</p>
              )}
              <p className="text-sm text-[var(--muted)]">{sponsor.category}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
