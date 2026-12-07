import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { LINKS_CONFIG } from '@/data/links';
import { getSafeExternalUrl, getSafeMailtoUrl } from '@/utils/safeUrl';

/** Giant hollow embossed wordmark between hairlines, navigation columns, contact/venue/follow, and bottom legal bar. */
export function Footer() {
  const channels = LINKS_CONFIG.social
    .map((channel) => ({ ...channel, safeUrl: getSafeExternalUrl(channel.url) }))
    .filter((channel) => channel.safeUrl);

  return (
    <footer className="surface-slate pt-12 md:pt-16 pb-8">
      <p
        aria-hidden="true"
        className="border-y border-[var(--border-footer)] py-6 md:py-8 px-[var(--gutter)] font-semibold leading-[0.9] tracking-[-0.05em] whitespace-nowrap overflow-hidden text-center select-none"
        style={{
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          color: 'var(--charcoal)',
          paintOrder: 'stroke fill',
          WebkitTextStroke: 'clamp(2px, 0.18vw, 3px) rgba(245, 245, 243, 0.24)',
          filter: 'drop-shadow(0 1px 0 rgba(245, 245, 243, 0.12)) drop-shadow(0 -1px 0 rgba(0, 0, 0, 0.75))',
        }}
      >
        V-LaunchPad 2027
      </p>

      <div className="container-editorial">
        <div className="py-12 md:py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h2 className="text-sm font-medium text-[var(--on-dark-muted)]">{col.heading}</h2>
              <ul className="mt-3 space-y-1 list-none p-0 m-0">
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center min-h-[32px] text-[var(--on-dark)] hover:underline underline-offset-4"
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
              <h2 className="text-sm font-medium text-[var(--on-dark-muted)]">Contact</h2>
              <a
                href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail, 'V-LaunchPad 2027 Inquiry')}
                className="mt-2 inline-block text-[var(--on-dark)] hover:underline underline-offset-4 break-all"
              >
                {LINKS_CONFIG.contact.officialEmail}
              </a>
              <p className="mt-1 text-sm text-[var(--on-dark-muted)]">{LINKS_CONFIG.contact.officeHours}</p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-[var(--on-dark-muted)]">Venue</h2>
              <p className="mt-2 text-[var(--on-dark)]">
                {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.city}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-[var(--on-dark-muted)]">Follow</h2>
              <ul className="mt-2 space-y-1 list-none p-0 m-0">
                {channels.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.safeUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[32px] text-[var(--on-dark)] hover:underline underline-offset-4"
                    >
                      {channel.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border-footer)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-[var(--on-dark-muted)]">
          <p>
            © {EVENT_CONFIG.year} V-LaunchPad, {EVENT_CONFIG.organisers.host}
          </p>
          <div className="flex items-center gap-6">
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
