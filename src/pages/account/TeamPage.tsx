import { Navigate } from 'react-router-dom';
import { usePageMeta } from '@/utils/seo';
import { AccountHeading } from '@/components/account/AccountLayout';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { DEMO_REGISTRATION } from '@/data/demoTeam';
import { CATEGORY_LABELS, TRACK_LABELS } from '@/services/launchpadDb';

/** DESIGN.md §5.14: what the team registered, read-only. */
export default function AccountTeamPage() {
  usePageMeta({ title: 'Team & venture', description: 'Your registered team and venture.', path: '/dashboard/team' });
  const { account } = useDemoAuth();
  if (account?.role !== 'participant') return <Navigate to="/dashboard" replace />;

  const reg = DEMO_REGISTRATION;
  const people = [
    { name: reg.lead_name, role: 'Team lead', degreeYear: reg.lead_degree_year, email: reg.lead_email },
    ...reg.members.map((m) => ({ name: m.name, role: m.role, degreeYear: m.degreeYear, email: m.email })),
  ];

  const venture = [
    { label: 'Track', value: TRACK_LABELS[reg.track_code] },
    { label: 'Category', value: CATEGORY_LABELS[reg.category] },
    { label: 'Venture', value: reg.venture_title },
    { label: 'Problem', value: reg.problem_statement },
    { label: 'Solution', value: reg.solution_summary },
  ];

  return (
    <>
      <AccountHeading
        title="Team & venture"
        intro="What you registered. To change anything, write to the organising team from the Contact page."
      />

      <h2 className="mt-10 text-[17px] font-semibold">Team</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        {reg.team_name}, {reg.institution}, {reg.city}. {people.length} of 5 members.
      </p>
      <ul className="mt-4 list-none p-0 m-0 border-t border-[var(--rule)]">
        {people.map((p) => (
          <li key={p.email} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-8 gap-y-1 py-4 border-b border-[var(--rule)]">
            <div>
              <p className="text-[15px] font-semibold">{p.name}</p>
              <p className="text-sm text-[var(--muted)]">{p.role}, {p.degreeYear}</p>
            </div>
            <p className="text-sm text-[var(--muted)] sm:self-center break-all">{p.email}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-[17px] font-semibold">Venture</h2>
      <dl className="mt-4 m-0 border-t border-[var(--rule)]">
        {venture.map((row) => (
          <div key={row.label} className="grid sm:grid-cols-[12rem_minmax(0,1fr)] gap-x-8 gap-y-1 py-4 border-b border-[var(--rule)]">
            <dt className="text-sm text-[var(--muted)]">{row.label}</dt>
            <dd className="m-0 text-[15px] max-w-[65ch]">{row.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
