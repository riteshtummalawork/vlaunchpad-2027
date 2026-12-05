import { ArrowUpRight, Handshake, Mail } from 'lucide-react';
import { SPONSORS_CONFIG } from '@/data/sponsors';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { getSafeExternalUrl, getSafeMailtoUrl } from '@/utils/safeUrl';

export default function SponsorsPage() {
  usePageMeta({
    title: 'Sponsors & Partners',
    description:
      'Sponsorship tiers, institutional partners, and ecosystem collaboration opportunities for V-LaunchPad 2027.',
    path: '/sponsors',
  });

  return (
    <>
      <PageHeader
        eyebrow="Ecosystem Alliances"
        title="Sponsors &"
        italicWord="Partners"
        subtitle="Partner with VIT-AP University, VIT-AP School of Business, and IIEC to empower the next wave of national student founders."
        breadcrumbLabel="Sponsors & Partners"
      />

      <section className="surface-ivory py-20 md:py-24 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-14">
          {SPONSORS_CONFIG.categories.map((category) => {
            const matching = SPONSORS_CONFIG.sponsors.filter((s) => s.category === category);
            return (
              <div key={category} className="space-y-5">
                <div className="flex items-center gap-4">
                  <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                    {category}
                  </h2>
                  <span className="h-px flex-1 bg-[var(--border-light)]" aria-hidden="true" />
                </div>

                {matching.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[var(--border-light-strong)] bg-white p-6 text-sm text-[var(--text-dark-muted)]">
                    {category} slots are open for the 2027 6th Edition — To Be Announced.
                  </div>
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {matching.map((sponsor) => {
                      const safeUrl = getSafeExternalUrl(sponsor.websiteUrl);
                      return (
                        <div
                          key={sponsor.id}
                          className="rounded-2xl border border-[var(--border-light)] bg-white p-7 flex flex-col justify-between min-h-[180px]"
                        >
                          <div className="min-h-[64px] flex items-center">
                            {sponsor.logoSrc ? (
                              <span
                                className={`inline-flex items-center justify-center rounded-lg overflow-hidden ${
                                  sponsor.logoSrc.includes('vtbif') || sponsor.logoSrc.includes('vitap')
                                    ? 'bg-white border border-[var(--border-light)] p-1.5'
                                    : 'bg-[#0C0E13] p-1.5'
                                }`}
                              >
                                <img
                                  src={sponsor.logoSrc}
                                  alt={sponsor.name}
                                  className="h-12 w-auto object-contain"
                                />
                              </span>
                            ) : (
                              <span className="font-display font-bold text-xl text-[var(--text-dark-muted)]">
                                To Be Announced
                              </span>
                            )}
                          </div>
                          <div className="pt-4 border-t border-[var(--border-light)] flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-[var(--text-dark)]">
                              {sponsor.name}
                            </span>
                            {safeUrl && (
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${sponsor.name}`}
                                className="touch-target inline-flex items-center justify-center text-[var(--brand-accent)]"
                              >
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="surface-obsidian py-16 md:py-20">
        <div className="container-editorial flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-gold)]">
              <Handshake className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
              <span>Become a 2027 Partner</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Collaborate with V-LaunchPad 2027
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-light-muted)]">
              Connect with venture funds, corporate innovation teams, and institutional sponsors supporting student entrepreneurship.
            </p>
          </div>
          <a
            href={getSafeMailtoUrl(
              SPONSORS_CONFIG.sponsorshipEmail,
              'V-LaunchPad 2027 Sponsorship & Partnership Inquiry'
            )}
            className="touch-target inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[var(--brand-accent)] text-white font-semibold text-sm hover:bg-[var(--brand-accent-hover)] transition-colors shrink-0"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact Partnership Desk</span>
          </a>
        </div>
      </section>
    </>
  );
}
