import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { SPONSORS_CONFIG } from '@/data/sponsors';
import { RevealText } from '@/components/animations/RevealText';

export function SponsorsShowcaseSection() {
  if (!EVENT_CONFIG.visibility.showSponsors) return null;

  return (
    <section className="surface-obsidian py-16 md:py-24 border-b border-[var(--border-dark)]">
      <div className="container-editorial space-y-10">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-display font-extrabold text-[var(--text-light)]"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Sponsors &amp; Ecosystem Partners
            </h2>
            <Link
              to="/sponsors"
              className="touch-target inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-light)] hover:text-[var(--brand-accent)] transition-colors"
            >
              <span>View Sponsorship Tiers</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealText>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPONSORS_CONFIG.sponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="rounded-xl border border-[var(--border-dark)] bg-[var(--bg-charcoal)] p-6 flex flex-col items-start justify-between min-h-[150px] hover:border-[var(--brand-gold)]/50 transition-colors"
            >
              <span className="text-xs font-semibold text-[var(--brand-gold)]">
                {sponsor.category}
              </span>
              <div className="my-4 w-full flex items-center min-h-[48px]">
                {sponsor.logoSrc ? (
                  <img
                    src={sponsor.logoSrc}
                    alt={sponsor.name}
                    loading="eager"
                    className="h-12 w-auto object-contain"
                  />
                ) : (
                  <span className="font-display font-bold text-base text-[var(--text-light-muted)]">
                    {sponsor.name}
                  </span>
                )}
              </div>
              <span className="text-xs text-[var(--text-light-muted)]">
                {sponsor.announced ? 'Confirmed Institutional Partner' : '2027 Partnership Open'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
