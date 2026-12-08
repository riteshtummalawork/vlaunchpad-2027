import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { LINKS_CONFIG } from '@/data/links';
import { getSafeExternalUrl, getSafeMailtoUrl } from '@/utils/safeUrl';

/** Watermark behind footer columns, brand summary, redirect columns, contact/venue, and bottom legal bar. */
export function Footer() {
  const channels = LINKS_CONFIG.social
    .map((channel) => ({ ...channel, safeUrl: getSafeExternalUrl(channel.url) }))
    .filter((channel) => channel.safeUrl);

  return (
    <footer className="surface-slate relative overflow-hidden pt-16 md:pt-20 pb-8">
      <div className="container-editorial relative">
        <div className="relative pb-12 md:pb-16">
          <p
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full text-center font-bold leading-none tracking-[-0.04em] whitespace-nowrap"
            style={{
              fontSize: 'clamp(3.35rem, 13.4vw, 12rem)',
              color: 'var(--charcoal)',
              paintOrder: 'stroke fill',
              WebkitTextStroke: 'clamp(1.5px, 0.14vw, 2.5px) rgba(245, 245, 243, 0.12)',
            }}
          >
            {EVENT_CONFIG.shortName}
          </p>

          <div className="relative z-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.2fr_1fr_1.15fr] lg:gap-6">
            <div>
              <div className="text-xl font-bold tracking-tight text-[var(--on-dark)]">
                {EVENT_CONFIG.name}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--on-dark-muted)] max-w-[30ch]">
                {EVENT_CONFIG.subtitle}
              </p>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-sm font-semibold text-[var(--on-dark)]">{col.heading}</h2>
                <ul className="mt-3 space-y-1 list-none p-0 m-0">
                  {col.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="inline-flex items-center min-h-[32px] text-sm text-[var(--on-dark-muted)] hover:text-[var(--on-dark)] hover:underline underline-offset-4 transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold text-[var(--on-dark)]">Contact</h2>
                <a
                  href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail, 'V-LaunchPad 2027 Inquiry')}
                  className="mt-3 inline-block text-sm text-[var(--on-dark-muted)] hover:text-[var(--on-dark)] hover:underline underline-offset-4 break-all transition-colors"
                >
                  {LINKS_CONFIG.contact.officialEmail}
                </a>
                <p className="mt-1 text-xs text-[var(--on-dark-muted)]">{LINKS_CONFIG.contact.officeHours}</p>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[var(--on-dark)]">Venue</h2>
                <p className="mt-2 text-sm text-[var(--on-dark-muted)]">
                  {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.city}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 pt-6 border-t border-[var(--border-footer)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-[var(--on-dark-muted)]">
          <p>
            © {EVENT_CONFIG.year} V-LaunchPad, {EVENT_CONFIG.organisers.host}
          </p>
          {/* The site links sit here, clear of the watermark behind the columns (owner, 2026-12-08). */}
          <div className="flex flex-wrap items-center gap-x-6">
            {channels.map((channel) => (
              <a
                key={channel.id}
                href={channel.safeUrl!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] hover:text-[var(--on-dark)]"
              >
                {channel.label}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <Link to="/privacy" className="inline-flex items-center min-h-[44px] hover:text-[var(--on-dark)]">
              Privacy policy
            </Link>
            <Link to="/contact" className="inline-flex items-center min-h-[44px] hover:text-[var(--on-dark)]">
              Contact organisers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
