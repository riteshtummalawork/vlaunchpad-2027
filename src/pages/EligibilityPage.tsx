import { CheckCircle2, FileText } from 'lucide-react';
import { ELIGIBILITY_CONFIG } from '@/data/competition';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

export default function EligibilityPage() {
  usePageMeta({
    title: 'Eligibility & Rules',
    description:
      'Review team eligibility, competition rules, participation fee status, and evaluation criteria for V-LaunchPad 2027.',
    path: '/eligibility',
  });

  return (
    <>
      <PageHeader
        eyebrow="Rulebook & Governance"
        title="Eligibility &"
        italicWord="Rules"
        subtitle="Clear participation standards and transparent jury criteria designed for student innovators and early-stage ventures."
        breadcrumbLabel="Eligibility & Rules"
      />

      <section className="surface-ivory py-20 md:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          {/* Main Rules Column */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-dark)]">
                Who Can Apply
              </h2>
              <ul className="space-y-3 list-none p-0 m-0">
                {ELIGIBILITY_CONFIG.whoCanApply.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-[var(--text-dark-muted)]">
                    <CheckCircle2 className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-8 border-t border-[var(--border-light)]">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-dark)]">
                General Competition Guidelines
              </h2>
              <ol className="space-y-3 pl-5 text-[var(--text-dark-muted)]">
                {ELIGIBILITY_CONFIG.guidelines.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-5 pt-8 border-t border-[var(--border-light)]">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-dark)]">
                Evaluation Pillars
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {ELIGIBILITY_CONFIG.evaluationCriteria.map((crit, idx) => (
                  <div
                    key={crit.title}
                    className="p-5 rounded-xl border border-[var(--border-light)] bg-white"
                  >
                    <span className="font-mono-tech text-xs text-[var(--brand-accent)]">
                      CRITERION 0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[var(--text-dark)] mt-1">
                      {crit.title}
                    </h3>
                    <p className="text-sm text-[var(--text-dark-muted)] mt-2">{crit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Quick Summary */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 rounded-2xl bg-[#0C0E13] text-white p-7 sm:p-8 border border-[var(--border-dark)] space-y-6">
              <div className="flex items-center gap-2.5 text-[var(--brand-gold)] font-mono-tech text-xs uppercase tracking-widest">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>2027 Key Parameters</span>
              </div>

              <dl className="space-y-4 divide-y divide-[var(--border-dark)]">
                <div className="pt-2">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-light-muted)]">
                    Team Size
                  </dt>
                  <dd className="text-sm font-medium text-white mt-1">
                    {ELIGIBILITY_CONFIG.teamSizeDisplay}
                  </dd>
                </div>
                <div className="pt-4">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-light-muted)]">
                    Participation Fee
                  </dt>
                  <dd className="text-sm font-medium text-white mt-1">
                    {ELIGIBILITY_CONFIG.feeDisplay}
                  </dd>
                </div>
                <div className="pt-4">
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-light-muted)]">
                    Submission Deadline
                  </dt>
                  <dd className="text-sm font-medium text-[var(--brand-gold)] mt-1">
                    {ELIGIBILITY_CONFIG.deadlineDisplay}
                  </dd>
                </div>
              </dl>

              <RegistrationButton className="w-full" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
