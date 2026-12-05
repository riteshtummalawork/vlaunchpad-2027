import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock, Mail, ShieldCheck } from 'lucide-react';
import { ELIGIBILITY_CONFIG } from '@/data/competition';
import { LINKS_CONFIG } from '@/data/links';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { getSafeExternalUrl, getSafeMailtoUrl } from '@/utils/safeUrl';

export default function RegisterPage() {
  const { isOpen, url, platformName, ctaLabel, closedLabel } = LINKS_CONFIG.registration;
  const safeRegistrationUrl = getSafeExternalUrl(url);

  usePageMeta({
    title: 'Registration',
    description:
      'Registration status, eligibility checklist, team rules, and official portal access for V-LaunchPad 2027 — 6th Edition.',
    path: '/register',
  });

  return (
    <>
      <PageHeader
        eyebrow="Team Onboarding · 6th Edition"
        title="Event"
        italicWord="Registration"
        subtitle="Official registration gateway, participation instructions, and pre-submission checklist for V-LaunchPad 2027."
        breadcrumbLabel="Registration"
      />

      <section className="surface-ivory py-20 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          {/* Status & Portal Action */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl bg-[#0C0E13] text-white p-7 sm:p-10 border border-[var(--border-dark)] space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                  {platformName}
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent)]/40 font-mono-tech text-xs text-white">
                  <Clock className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>{isOpen ? 'Registrations Live' : 'Opening Soon'}</span>
                </span>
              </div>

              {isOpen && safeRegistrationUrl ? (
                <>
                  <h2 className="font-display font-extrabold text-3xl text-white">
                    Registrations are Open for 2027
                  </h2>
                  <p className="text-[var(--text-light-muted)] leading-relaxed">
                    Proceed to the official registration portal below to submit your team details and venture track selection.
                  </p>
                  <a
                    href={safeRegistrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target inline-flex items-center gap-2 px-7 py-4 rounded-md bg-[var(--brand-accent)] text-white font-semibold hover:bg-[var(--brand-accent-hover)] transition-colors"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                    {closedLabel}
                  </h2>
                  <p className="text-[var(--text-light-muted)] leading-relaxed">
                    Official registration links for the 6th Edition (2027) are not open yet. Once published by VIT-AP University, the verified portal link (Google Form / University Registration Portal) will activate directly here.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/competition"
                      className="touch-target inline-flex items-center px-5 py-3 rounded-md bg-white text-[#0C0E13] text-sm font-semibold hover:bg-[var(--bg-ivory)] transition-colors"
                    >
                      Prepare Under 5 Tracks
                    </Link>
                    <a
                      href={getSafeMailtoUrl(
                        LINKS_CONFIG.contact.officialEmail,
                        'Notification Request — V-LaunchPad 2027 Registration'
                      )}
                      className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-dark-strong)] text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email Organising Desk</span>
                    </a>
                  </div>
                </>
              )}
            </div>

            {/* Instructions */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-white p-7 sm:p-8 space-y-5">
              <h3 className="font-display font-extrabold text-2xl text-[var(--text-dark)]">
                Registration Instructions &amp; Guidelines
              </h3>
              <ol className="space-y-3 pl-5 text-[var(--text-dark-muted)]">
                <li>Confirm your venture aligns with one of the five core V-LaunchPad tracks.</li>
                <li>Prepare your team roster, institutional affiliation, and lead founder contact details.</li>
                <li>Draft an executive pitch deck ready for Stage 02 submission once registration opens.</li>
                {ELIGIBILITY_CONFIG.guidelines.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Summary Card */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[var(--border-light)] bg-white p-7 space-y-5">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-accent)]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Entry Parameters</span>
              </div>

              <dl className="space-y-4 divide-y divide-[var(--border-light)]">
                <div className="pt-1">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-dark-muted)]">
                    Eligibility
                  </dt>
                  <dd className="mt-2 space-y-2">
                    {ELIGIBILITY_CONFIG.whoCanApply.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-sm text-[var(--text-dark)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-dark-muted)]">
                    Team Size
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--text-dark)] mt-1">
                    {ELIGIBILITY_CONFIG.teamSizeDisplay}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-dark-muted)]">
                    Participation Fees
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--text-dark)] mt-1">
                    {ELIGIBILITY_CONFIG.feeDisplay}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-dark-muted)]">
                    Registration Deadline
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--brand-accent)] mt-1">
                    {ELIGIBILITY_CONFIG.deadlineDisplay}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[var(--border-light)] text-xs text-[var(--text-dark-muted)]">
                Questions? Contact{' '}
                <a
                  href={getSafeMailtoUrl(LINKS_CONFIG.contact.officialEmail)}
                  className="font-semibold text-[var(--text-dark)] underline"
                >
                  {LINKS_CONFIG.contact.officialEmail}
                </a>
                .
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
