import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { usePageMeta } from '@/utils/seo';
import { AccountHeading } from '@/components/account/AccountLayout';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { useDemoDeck } from '@/hooks/useDemoDeck';
import { DEMO_REGISTRATION, PITCH_DECK_DEADLINE, SHORTLIST_ORDER } from '@/data/demoTeam';
import { EVENT_CONFIG } from '@/data/event';
import { STARTUP_JOURNEY } from '@/data/competition';
import { SHORTLIST_LABELS, VERIFICATION_LABELS } from '@/services/launchpadDb';

/** DESIGN.md §5.14: status at a glance and the one thing to do next. */
export default function OverviewPage() {
  usePageMeta({ title: 'Overview', description: 'Your V-LaunchPad 2027 team overview.', path: '/dashboard' });
  const { account } = useDemoAuth();
  const { deck } = useDemoDeck();
  if (!account) return null;

  if (account.role === 'organiser') {
    return (
      <>
        <AccountHeading title={`Welcome, ${account.name}`} intro="Review registrations and verify teams from the verification desk." />
        <dl className="m-0">
          <Row label="Summit" value={EVENT_CONFIG.eventDateDisplay} meta={`${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.city}`} />
        </dl>
        <Link to="/admin" className="btn btn-primary mt-8">
          Open the verification desk
        </Link>
      </>
    );
  }

  const reg = DEMO_REGISTRATION;
  const current = SHORTLIST_ORDER.indexOf(reg.shortlist_stage as (typeof SHORTLIST_ORDER)[number]);
  const submission = STARTUP_JOURNEY[1];

  return (
    <>
      <AccountHeading title={`Welcome, ${account.name}`} intro={`${reg.team_name}, ${reg.institution}`} />

      {/* The one thing to do next. */}
      <div className="mt-8 p-6 bg-[var(--stone)] rounded-[var(--radius-md)]">
        {deck ? (
          <>
            <p className="text-[17px] font-semibold">Pitch deck received</p>
            <p className="mt-1 text-[15px] text-[var(--muted)]">
              {deck.name}. You can replace it until {PITCH_DECK_DEADLINE}.
            </p>
            <Link to="/dashboard/deck" className="text-link inline-flex items-center min-h-[44px] mt-2">
              View pitch deck
            </Link>
          </>
        ) : (
          <>
            <p className="text-[17px] font-semibold">Next: upload your pitch deck</p>
            <p className="mt-1 text-[15px] text-[var(--muted)]">{submission.summary}</p>
            <Link to="/dashboard/deck" className="btn btn-primary mt-4">
              Upload pitch deck
            </Link>
          </>
        )}
      </div>

      <dl className="mt-8 m-0">
        <Row label="Application" value={VERIFICATION_LABELS[reg.verification_status]} meta="The organising team checks every registration before shortlisting." />
        <div className="grid sm:grid-cols-[12rem_minmax(0,1fr)] gap-x-8 gap-y-3 py-5 border-b border-[var(--rule)]">
          <dt className="text-sm text-[var(--muted)]">Shortlist</dt>
          <dd className="m-0">
            <ol className="list-none p-0 m-0 flex flex-col gap-3">
              {SHORTLIST_ORDER.map((stage, i) => {
                const done = i < current;
                const now = i === current;
                return (
                  <li key={stage} className="flex items-center gap-3" aria-current={now ? 'step' : undefined}>
                    <span
                      aria-hidden="true"
                      className={`grid place-items-center size-6 rounded-full text-[12px] ${
                        done
                          ? 'bg-[var(--ink)] text-[var(--white)]'
                          : now
                            ? 'bg-[var(--accent)] text-[var(--white)]'
                            : 'border border-[var(--rule-strong)] text-[var(--muted)]'
                      }`}
                    >
                      {done ? <Check size={14} strokeWidth={2.5} /> : i + 1}
                    </span>
                    <span className={`text-[15px] ${now ? 'font-semibold text-[var(--ink)]' : 'text-[var(--muted)]'}`}>
                      {SHORTLIST_LABELS[stage]}
                      {now && <span className="sr-only"> (current stage)</span>}
                    </span>
                  </li>
                );
              })}
            </ol>
          </dd>
        </div>
        <Row label="Summit" value={EVENT_CONFIG.eventDateDisplay} meta={`${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.city}`} />
      </dl>

      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 list-none p-0 m-0">
        <li>
          <Link to="/schedule" className="text-link inline-flex items-center min-h-[44px]">See the schedule</Link>
        </li>
        <li>
          <Link to="/faqs" className="text-link inline-flex items-center min-h-[44px]">Read the FAQs</Link>
        </li>
      </ul>
    </>
  );
}

function Row({ label, value, meta }: { label: string; value: string; meta?: string }) {
  return (
    <div className="grid sm:grid-cols-[12rem_minmax(0,1fr)] gap-x-8 gap-y-1 py-5 border-b border-[var(--rule)]">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="m-0">
        <p className="text-[17px] font-semibold">{value}</p>
        {meta && <p className="mt-1 text-sm text-[var(--muted)]">{meta}</p>}
      </dd>
    </div>
  );
}
