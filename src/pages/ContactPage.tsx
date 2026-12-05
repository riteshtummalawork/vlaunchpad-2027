import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { LINKS_CONFIG } from '@/data/links';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { getSafeMailtoUrl } from '@/utils/safeUrl';

export default function ContactPage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [subject, setSubject] = useState('Team Participation Inquiry — V-LaunchPad 2027');
  const [message, setMessage] = useState('');

  usePageMeta({
    title: 'Contact',
    description:
      'Reach the V-LaunchPad 2027 organising desk at VIT-AP University, Amaravati for team, sponsor, or institutional queries.',
    path: '/contact',
  });

  const copyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Organising Desk"
        title="Contact"
        italicWord="Us"
        subtitle="Connect directly with the V-LaunchPad 2027 organising committee at VIT-AP School of Business and IIEC."
        breadcrumbLabel="Contact"
      />

      <section className="surface-ivory py-20 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[var(--border-light)] bg-white p-6 space-y-5">
              <h2 className="font-display font-bold text-xl text-[var(--text-dark)]">
                Official Communication Channels
              </h2>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--bg-ivory)] flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--brand-accent)]">
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>General &amp; Participant Desk</span>
                    </div>
                    <a
                      href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail)}
                      className="block font-semibold text-sm text-[var(--text-dark)] break-all hover:underline"
                    >
                      {LINKS_CONFIG.contact.officialEmail}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('official', LINKS_CONFIG.contact.officialEmail)}
                    aria-label="Copy official email"
                    className="touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-light-strong)] bg-white px-2.5 text-xs"
                  >
                    {copiedField === 'official' ? (
                      <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4 text-[var(--text-dark)]" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-ivory)] flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--brand-gold)]">
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sponsorships &amp; IIEC Partnerships</span>
                    </div>
                    <a
                      href={getSafeMailtoUrl(LINKS_CONFIG.contact.sponsorshipEmail)}
                      className="block font-semibold text-sm text-[var(--text-dark)] break-all hover:underline"
                    >
                      {LINKS_CONFIG.contact.sponsorshipEmail}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('sponsor', LINKS_CONFIG.contact.sponsorshipEmail)}
                    aria-label="Copy sponsorship email"
                    className="touch-target inline-flex items-center justify-center rounded-lg border border-[var(--border-light-strong)] bg-white px-2.5 text-xs"
                  >
                    {copiedField === 'sponsor' ? (
                      <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4 text-[var(--text-dark)]" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg-ivory)] space-y-1">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-dark-muted)]">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Helpline</span>
                  </div>
                  <p className="text-sm font-medium text-[var(--text-dark)]">
                    {LINKS_CONFIG.contact.phoneDisplay}
                  </p>
                  <p className="text-xs text-[var(--text-dark-muted)]">
                    {LINKS_CONFIG.contact.officeHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0C0E13] text-white p-6 space-y-3 border border-[var(--border-dark)]">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--brand-gold)]">
                <MapPin className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                <span>Summit Venue</span>
              </div>
              <p className="font-display font-bold text-lg">{EVENT_CONFIG.venue.name}</p>
              <p className="text-sm text-[var(--text-light-muted)]">
                {EVENT_CONFIG.venue.addressLine}, {EVENT_CONFIG.venue.city},{' '}
                {EVENT_CONFIG.venue.state} {EVENT_CONFIG.venue.postalCode},{' '}
                {EVENT_CONFIG.venue.country}
              </p>
            </div>
          </div>

          {/* Direct Email Composer (Static-compatible Mailto Launcher) */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-light)] bg-white p-7 sm:p-10 space-y-6">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-accent)]">
                Direct Email Draft
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-dark)] mt-2">
                Compose Inquiry to the Organising Committee
              </h2>
              <p className="text-sm text-[var(--text-dark-muted)] mt-2">
                Prepare your message below and open it directly in your mail client addressed to{' '}
                <span className="font-semibold text-[var(--text-dark)]">
                  {LINKS_CONFIG.contact.officialEmail}
                </span>
                .
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-dark)] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[var(--border-light-strong)] bg-[var(--bg-ivory)] text-[var(--text-dark)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-dark)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your institution, query regarding tracks/eligibility, or partnership proposal..."
                  className="w-full p-4 rounded-xl border border-[var(--border-light-strong)] bg-[var(--bg-ivory)] text-[var(--text-dark)]"
                />
              </div>

              <a
                href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail, subject, message)}
                className="touch-target inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[var(--brand-accent)] text-white font-semibold text-sm hover:bg-[var(--brand-accent-hover)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Open in Email Client</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
