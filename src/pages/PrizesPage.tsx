import { Award, Building, Sparkles, Trophy } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

const OPPORTUNITY_PILLARS = [
  {
    icon: Trophy,
    label: 'Cash Awards & Recognition',
    status: '2027 Pool To Be Announced',
    detail:
      'Top-performing finalist teams across tracks are recognised during the Grand Finale valedictory ceremony. Exact 2027 prize amounts will be published upon official confirmation.',
  },
  {
    icon: Building,
    label: 'Incubation & Workspace Pathways',
    status: 'Subject to Confirmation',
    detail:
      'High-potential ventures receive structured evaluation for institutional incubation support through VIT-AP IIEC and partner innovation hubs.',
  },
  {
    icon: Sparkles,
    label: 'Investor & Ecosystem Exposure',
    status: 'Confirmed Format',
    detail:
      'Direct pitching interaction with angel investors, venture mentors, and corporate innovation leaders attending the summit.',
  },
  {
    icon: Award,
    label: 'Official Summit Citations',
    status: 'Confirmed Format',
    detail:
      'Official participation and merit recognition from VIT-AP University, VIT-AP School of Business, and IIEC.',
  },
];

export default function PrizesPage() {
  usePageMeta({
    title: 'Prizes & Opportunities',
    description:
      'Explore awards, incubation pathways, mentorship, and investor opportunities at V-LaunchPad 2027 — 6th Edition.',
    path: '/prizes',
  });

  return (
    <>
      <PageHeader
        eyebrow="Rewards & Venture Growth"
        title="Prizes &"
        italicWord="Opportunities"
        subtitle="Designed to accelerate validated student ventures beyond the competition stage through recognition, mentorship, and incubation access."
        breadcrumbLabel="Prizes & Opportunities"
      />

      <section className="surface-ivory py-20 md:py-24 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-12">
          <div className="rounded-2xl bg-[#0C0E13] text-white p-8 sm:p-10 border border-[var(--border-dark)] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                2027 Total Prize Pool
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2">
                {EVENT_CONFIG.visibility.showPrizeAmounts ? 'Confirmed' : 'To Be Announced'}
              </h2>
              <p className="text-sm text-[var(--text-light-muted)] mt-2 max-w-xl">
                Official 2027 cash prize breakdowns and special track awards will be updated here once ratified by the university steering committee.
              </p>
            </div>
            <RegistrationButton size="lg" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {OPPORTUNITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.label}
                  className="rounded-2xl border border-[var(--border-light)] bg-white p-7 space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[var(--brand-accent-soft)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--bg-ivory-warm)] text-[var(--text-dark)]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[var(--text-dark)]">
                    {item.label}
                  </h3>
                  <p className="text-[var(--text-dark-muted)] leading-relaxed">{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
