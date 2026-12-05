import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { LINKS_CONFIG } from '@/data/links';
import { getSafeExternalUrl, getSafeMailtoUrl } from '@/utils/safeUrl';

export function Footer() {
  return (
    <footer className="surface-obsidian border-t border-[var(--border-dark)] pt-16 pb-10">
      <div className="container-editorial">
        {/* Institutional Header Bar */}
        <div className="pb-12 border-b border-[var(--border-dark)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <div className="font-display font-extrabold text-2xl tracking-tight text-white uppercase">
              V-LAUNCHPAD <span className="text-[var(--brand-accent)]">2027</span>
            </div>
            <p className="text-sm text-[var(--text-light-muted)] leading-relaxed">
              {EVENT_CONFIG.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech uppercase tracking-wider text-[var(--text-light-muted)]">
            <span className="px-3 py-1.5 border border-[var(--border-dark)] text-white">
              VIT-AP University
            </span>
            <span className="px-3 py-1.5 border border-[var(--border-dark)]">
              School of Business
            </span>
            <span className="px-3 py-1.5 border border-[var(--border-dark)]">
              IIEC
            </span>
            <span className="px-3 py-1.5 border border-[var(--border-dark)]">
              V-TBIF
            </span>
          </div>
        </div>

        {/* Navigation Columns + Venue & Contact */}
        <div className="py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 border-b border-[var(--border-dark)]">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-2 space-y-4">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                {col.heading}
              </h2>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center min-h-[32px] text-sm text-[var(--text-light-muted)] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="sm:col-span-2 lg:col-span-6 lg:pl-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                  Venue
                </h2>
                <div className="flex items-start gap-2.5 text-sm text-[var(--text-light-muted)]">
                  <MapPin className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">{EVENT_CONFIG.venue.name}</p>
                    <p>{EVENT_CONFIG.venue.campus}</p>
                    <p>
                      {EVENT_CONFIG.venue.city}, {EVENT_CONFIG.venue.state} {EVENT_CONFIG.venue.postalCode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                  Official Desk
                </h2>
                <div className="space-y-2 text-sm text-[var(--text-light-muted)]">
                  <a
                    href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail, 'V-LaunchPad 2027 Inquiry')}
                    className="inline-flex items-center gap-2 text-white hover:text-[var(--brand-accent)] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                    <span>{LINKS_CONFIG.contact.officialEmail}</span>
                  </a>
                  <p className="text-xs">{LINKS_CONFIG.contact.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                Channels
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {LINKS_CONFIG.social.map((channel) => {
                  const safeUrl = getSafeExternalUrl(channel.url);
                  if (!safeUrl) {
                    return (
                      <span
                        key={channel.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-dark)] text-xs text-[var(--text-light-muted)]"
                      >
                        {channel.label}: {channel.handle}
                      </span>
                    );
                  }
                  return (
                    <a
                      key={channel.id}
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="touch-target inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-dark-strong)] text-xs font-medium text-white hover:border-[var(--brand-accent)] transition-colors"
                    >
                      <span>{channel.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[var(--text-light-muted)]">
          <p>
            © {EVENT_CONFIG.year} V-LaunchPad · {EVENT_CONFIG.organisers.host}. Organised by{' '}
            {EVENT_CONFIG.organisers.primaryUnit} &amp; {EVENT_CONFIG.organisers.coHostUnit}.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Organisers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
