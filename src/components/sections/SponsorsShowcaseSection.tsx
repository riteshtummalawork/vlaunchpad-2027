import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SPONSORS_CONFIG } from '@/data/sponsors';
import { SectionHead } from '@/components/ui/SectionHead';

export function SponsorsShowcaseSection() {
  if (!EVENT_CONFIG.visibility.showSponsors) return null;

  return (
    <section className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Partners"
          title="Sponsors and ecosystem partners"
          actions={
            <Link to="/sponsors" className="btn btn-outline">
              View sponsorship tiers
            </Link>
          }
        />

        <div className="rule-grid sm:grid-cols-2 lg:grid-cols-4">
          {SPONSORS_CONFIG.sponsors.map((sponsor) => (
            <div key={sponsor.id} className="p-6 flex flex-col gap-4 min-h-[180px]">
              <p className="text-sm text-[var(--muted)]">{sponsor.category}</p>
              <div className="flex-1 flex items-center">
                {sponsor.logoSrc ? (
                  <img src={sponsor.logoSrc} alt={sponsor.name} loading="lazy" className="h-12 w-auto object-contain" />
                ) : (
                  <span className="font-display text-xl text-[var(--ink)]">{sponsor.name}</span>
                )}
              </div>
              <p className="text-sm text-[var(--muted)]">
                {sponsor.announced ? 'Confirmed institutional partner' : '2027 partnership open'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
