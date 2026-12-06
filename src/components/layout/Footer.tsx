import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { LINKS_CONFIG } from '@/data/links';
import { getSafeExternalUrl, getSafeMailtoUrl } from '@/utils/safeUrl';

export function Footer() {
  return (
    <footer className="surface-slate border-t border-[var(--border-light)] pt-16 pb-10">
      <div className="container-editorial">
        <div className="pb-12 border-b border-[var(--border-footer)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-md">
            <div className="font-display font-extrabold text-2xl tracking-tight text-[var(--text-footer)]">
              V-LaunchPad 2027
            </div>
            <p className="text-sm text-[var(--text-footer-muted)] leading-relaxed">
              {EVENT_CONFIG.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-footer-muted)]">
            <span className="px-3 py-1.5 rounded-md border border-[var(--border-footer)] text-[var(--text-footer)]">
              VIT-AP University
            </span>
            <span className="px-3 py-1.5 rounded-md border border-[var(--border-footer)]">
              School of Business
            </span>
            <span className="px-3 py-1.5 rounded-md border border-[var(--border-footer)]">
              IIEC
            </span>
            <span className="px-3 py-1.5 rounded-md border border-[var(--border-footer)]">
              V-TBIF
            </span>
          </div>
        </div>

        <div className="py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 border-b border-[var(--border-footer)]">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-2 space-y-4">
              <h2 className="text-xs font-semibold text-[var(--text-footer)]">
                {col.heading}
              </h2>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center min-h-[32px] text-sm text-[var(--text-footer-muted)] hover:text-[var(--text-footer)] transition-colors"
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
                <h2 className="text-xs font-semibold text-[var(--text-footer)]">
                  Venue
                </h2>
                <div className="flex items-start gap-2.5 text-sm text-[var(--text-footer-muted)]">
                  <MapPin className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[var(--text-footer)] font-medium">{EVENT_CONFIG.venue.name}</p>
                    <p>{EVENT_CONFIG.venue.campus}</p>
                    <p>
                      {EVENT_CONFIG.venue.city}, {EVENT_CONFIG.venue.state} {EVENT_CONFIG.venue.postalCode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-xs font-semibold text-[var(--text-footer)]">
                  Official Desk
                </h2>
                <div className="space-y-2 text-sm text-[var(--text-footer-muted)]">
                  <a
                    href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail, 'V-LaunchPad 2027 Inquiry')}
                    className="inline-flex items-center gap-2 text-[var(--text-footer)] hover:underline break-all"
                  >
                    <Mail className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                    <span>{LINKS_CONFIG.contact.officialEmail}</span>
                  </a>
                  <p className="text-xs">{LINKS_CONFIG.contact.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold text-[var(--text-footer)]">
                Channels
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {LINKS_CONFIG.social.map((channel) => {
                  const safeUrl = getSafeExternalUrl(channel.url);
                  if (!safeUrl) {
                    return (
                      <span
                        key={channel.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-footer)] text-xs text-[var(--text-footer-muted)]"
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
                      className="touch-target inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-footer)] text-xs font-medium text-[var(--text-footer)] hover:bg-white/10 transition-colors"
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

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[var(--text-footer-muted)]">
          <p>
            © {EVENT_CONFIG.year} V-LaunchPad, {EVENT_CONFIG.organisers.host}. Organised by{' '}
            {EVENT_CONFIG.organisers.primaryUnit} &amp; {EVENT_CONFIG.organisers.coHostUnit}.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[var(--text-footer)] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[var(--text-footer)] transition-colors">
              Contact Organisers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
