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
      'Registration status, eligibility checklist, team rules, and official portal access for V-LaunchPad 2027, 6th Edition.',
    path: '/register',
  });

  return (
    <>
      <PageHeader
        title="Event Registration"
        subtitle="Official registration gateway, participation instructions, and pre-submission checklist for V-LaunchPad 2027."
        breadcrumbLabel="Registration"
      />

      <section className="surface-paper py-20 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl bg-[var(--bg-white)] text-[var(--text-dark)] p-7 sm:p-10 border border-[var(--border-light)] space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[var(--brand-gold)]">
                  {platformName}
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent)]/30 text-xs font-semibold text-[var(--brand-accent)]">
                  <Clock className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>{isOpen ? 'Registrations Live' : 'Opening Soon'}</span>
                </span>
              </div>

              {isOpen && safeRegistrationUrl ? (
                <>
                  <h2 className="font-display font-extrabold text-3xl text-[var(--text-dark)]">
                    Registrations are Open for 2027
                  </h2>
                  <p className="text-[var(--text-dark-muted)] leading-relaxed">
                    Proceed to the official registration portal below to submit your team details and venture track selection.
                  </p>
                  <a
                    href={safeRegistrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target inline-flex items-center gap-2 px-7 py-4 rounded-md bg-[var(--brand-accent)] text-[var(--text-on-accent)] font-semibold hover:bg-[var(--brand-accent-hover)] transition-colors"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text-dark)]">
                    {closedLabel}
                  </h2>
                  <p className="text-[var(--text-dark-muted)] leading-relaxed">
                    Official registration links for the 6th Edition (2027) are not open yet. Once published by VIT-AP University, the verified portal link will activate directly here.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/competition"
                      className="touch-target inline-flex items-center px-5 py-3 rounded-md bg-[var(--text-dark)] text-[var(--text-on-accent)] text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      Prepare Under 5 Tracks
                    </Link>
                    <a
                      href={getSafeMailtoUrl(
                        LINKS_CONFIG.contact.officialEmail,
                        'Notification Request: V-LaunchPad 2027 Registration'
                      )}
                      className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-paper)] text-[var(--text-dark)] text-sm font-semibold hover:bg-[var(--bg-stone)] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email Organising Desk</span>
                    </a>
                  </div>
                </>
              )}
            </div>

            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-white)] p-7 sm:p-8 space-y-5">
              <h3 className="font-display font-extrabold text-2xl text-[var(--text-dark)]">
                Registration Instructions &amp; Guidelines
              </h3>
              <ol className="space-y-3 pl-5 text-[var(--text-dark-muted)]">
                <li>Confirm your venture aligns with one of the five core themes and submit your initial proposal with zero registration fee by January 9, 2027.</li>
                <li>Attend the two VC Master Classes (January 16 and February 13, 2027) open to all registered teams to refine pitch decks and reports.</li>
                <li>Submit idea pitch decks by January 23, 2027 ahead of Round 1 Wadhwani Foundation-trained faculty screening (80 teams) on February 6, 2027.</li>
                {ELIGIBILITY_CONFIG.guidelines.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-white)] p-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--brand-accent)]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Entry Parameters</span>
              </div>

              <dl className="space-y-4 divide-y divide-[var(--border-light)]">
                <div className="pt-1">
                  <dt className="text-xs text-[var(--text-dark-muted)]">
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
                  <dt className="text-xs text-[var(--text-dark-muted)]">
                    Team Size
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--text-dark)] mt-1">
                    {ELIGIBILITY_CONFIG.teamSizeDisplay}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-xs text-[var(--text-dark-muted)]">
                    Participation Fees
                  </dt>
                  <dd className="text-sm font-semibold text-[var(--text-dark)] mt-1">
                    {ELIGIBILITY_CONFIG.feeDisplay}
                  </dd>
                </div>

                <div className="pt-4">
                  <dt className="text-xs text-[var(--text-dark-muted)]">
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
