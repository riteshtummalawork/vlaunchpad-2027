import { Award, Building, Sparkles, Train, Trophy } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { RegistrationButton } from '@/components/ui/RegistrationButton';

const STARTUP_PRIZES = [
  { rank: 'Winner', amount: 'Rs. 1,00,000' },
  { rank: 'First Runner-Up', amount: 'Rs. 75,000' },
  { rank: 'Two Consolation Prizes', amount: 'Rs. 10,000 each' },
];

const IDEATION_PRIZES = [
  { rank: 'Winner', amount: 'Rs. 30,000' },
  { rank: 'First Runner-Up', amount: 'Rs. 20,000' },
  { rank: 'Second Runner-Up', amount: 'Rs. 10,000' },
];

const OPPORTUNITY_PILLARS = [
  {
    icon: Building,
    label: 'V-Launch Internal Seed Grant Scheme',
    status: 'Top 10 Internal Teams',
    detail:
      'Additionally, the top 10 shortlisted internal teams from VIT-AP are encouraged to apply for V-Launch Internal Seed Grant Scheme funding for their business ideas.',
  },
  {
    icon: Sparkles,
    label: 'VC & Angel Mentoring & Seed Support',
    status: 'Confirmed Format',
    detail:
      'Venture capitalists, angel investors, and industry experts serve on the jury, deliver two VC Master Classes (Jan 16 & Feb 13), and are encouraged to offer seed fund support.',
  },
  {
    icon: Train,
    label: 'Travel Reimbursement & Hostel Stay',
    status: 'External Finalists',
    detail:
      'Bus / 3-Tier AC train travel reimbursement and University hostel accommodation for outstation Finale teams on March 18–19, 2027; university buses from Vijayawada, Guntur & Tenali.',
  },
  {
    icon: Award,
    label: 'Prototype Stalls & 30 Industry Expo Booths',
    status: 'SAC Building Venue',
    detail:
      'Shortlisted finalists display prototypes in dedicated SAC Building stalls alongside 30 non-competition booths reserved for industry start-ups and sponsors.',
  },
];

export default function PrizesPage() {
  usePageMeta({
    title: 'Prizes & Opportunities',
    description:
      'Explore Rs. 2,55,000 proposed prize money across Start-up Pitching and Ideation tracks, V-Launch Internal Seed Grants, and travel support at V-LaunchPad 2027.',
    path: '/prizes',
  });

  return (
    <>
      <PageHeader
        title="Prizes & Opportunities"
        subtitle="Proposed cash awards across Start-up Pitching and Ideation categories alongside V-Launch Internal Seed Grants, VC mentoring, and travel reimbursement."
        breadcrumbLabel="Prizes & Opportunities"
      />

      <section className="surface-paper py-20 md:py-24 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-12">
          <div className="rounded-[var(--radius-md)] bg-[var(--bg-white)] text-[var(--text-dark)] p-8 sm:p-10 border border-[var(--border-light-strong)] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="text-xs font-semibold text-[var(--brand-accent)]">
                2027 Proposed Total Cash Pool
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[var(--text-dark)] mt-2">
                {EVENT_CONFIG.visibility.showPrizeAmounts ? 'Rs. 2,55,000 + Seed Grants' : 'To Be Announced'}
              </h2>
              <p className="text-sm text-[var(--text-dark-muted)] mt-2 max-w-2xl">
                Rs. 1,95,000 proposed for Start-up Pitching and Rs. 60,000 for Ideation, plus V-Launch Internal Seed Grant Scheme access for top 10 internal teams.
              </p>
            </div>
            <RegistrationButton size="lg" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[var(--radius-md)] border border-[var(--brand-accent)]/35 bg-[var(--bg-white)] p-7 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[var(--text-dark)]">
                      Start-up Pitching
                    </h3>
                    <p className="text-xs text-[var(--text-dark-muted)]">20 Shortlisted Teams</p>
                  </div>
                </div>
                <span className="font-mono-tech text-xs font-semibold px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                  Rs. 1,95,000 Total
                </span>
              </div>

              <dl className="divide-y divide-[var(--border-light)] border-t border-[var(--border-light)]">
                {STARTUP_PRIZES.map((row) => (
                  <div key={row.rank} className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-sm font-medium text-[var(--text-dark-muted)]">{row.rank}</dt>
                    <dd className="font-display font-bold text-lg text-[var(--text-dark)]">{row.amount}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="rounded-[var(--radius-md)] border border-[var(--border-light-strong)] bg-[var(--bg-white)] p-7 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--brand-gold-soft)] flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-[var(--brand-gold)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[var(--text-dark)]">
                      Ideation Track
                    </h3>
                    <p className="text-xs text-[var(--text-dark-muted)]">Top 40 Teams (8 per Theme)</p>
                  </div>
                </div>
                <span className="font-mono-tech text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-stone)] text-[var(--text-dark)]">
                  Rs. 60,000 Total
                </span>
              </div>

              <dl className="divide-y divide-[var(--border-light)] border-t border-[var(--border-light)]">
                {IDEATION_PRIZES.map((row) => (
                  <div key={row.rank} className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-sm font-medium text-[var(--text-dark-muted)]">{row.rank}</dt>
                    <dd className="font-display font-bold text-lg text-[var(--text-dark)]">{row.amount}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {OPPORTUNITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.label}
                  className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-7 space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[var(--brand-accent)]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--bg-stone)] text-[var(--text-dark)]">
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
