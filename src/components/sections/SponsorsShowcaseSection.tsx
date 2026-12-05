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
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                Partnerships &amp; Support
              </p>
              <h2
                className="font-display font-extrabold text-white mt-2"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Sponsors &amp; Ecosystem Partners
              </h2>
            </div>
            <Link
              to="/sponsors"
              className="touch-target inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[var(--brand-accent)] transition-colors"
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
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                {sponsor.category}
              </span>
              <div className="my-4 w-full flex items-center min-h-[56px]">
                {sponsor.logoSrc ? (
                  <span
                    className={`inline-flex items-center justify-center rounded-lg overflow-hidden ${
                      sponsor.logoSrc.includes('vtbif') || sponsor.logoSrc.includes('vitap')
                        ? 'bg-white px-2.5 py-1.5'
                        : 'bg-black px-2 py-1 border border-white/15'
                    }`}
                  >
                    <img
                      src={sponsor.logoSrc}
                      alt={sponsor.name}
                      loading="lazy"
                      className="h-12 w-auto object-contain"
                    />
                  </span>
                ) : (
                  <span className="font-display font-bold text-base text-[var(--text-light-muted)]">
                    To Be Announced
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
