import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { EVENT_CONFIG } from '@/data/event';
import { STARTUP_JOURNEY } from '@/data/competition';

/** DESIGN.md §5.13: placeholder dashboard behind the demo sign-in. */
export default function DashboardPage() {
  usePageMeta({ title: 'Dashboard', description: 'Your V-LaunchPad 2027 team dashboard.', path: '/dashboard' });
  const { account, signOut } = useDemoAuth();
  const [signedOut, setSignedOut] = useState(false);

  // After Sign out go home; any other signed-out visit goes to the sign-in page.
  if (signedOut) return <Navigate to="/" replace />;
  if (!account) return <Navigate to="/sign-in" replace />;

  const nextStage = STARTUP_JOURNEY[0];
  const roleLabel = account.role === 'organiser' ? 'Organiser' : 'Participant';

  const rows = [
    { label: 'Next stage', value: nextStage.title, meta: nextStage.dateStatus },
    { label: 'Summit', value: EVENT_CONFIG.eventDateDisplay, meta: `${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.city}` },
  ];

  const links = [
    { to: '/portal', label: 'Upload your pitch deck' },
    { to: '/schedule', label: 'See the schedule' },
    ...(account.role === 'organiser' ? [{ to: '/admin', label: 'Open the verification desk' }] : []),
  ];

  return (
    <>
      <PageHeader
        title={`Welcome, ${account.name}`}
        subtitle={account.team ? `${roleLabel}, ${account.team}` : roleLabel}
        breadcrumbLabel="Dashboard"
      />
      <section className="py-[var(--section-y)]">
        <div className="container-editorial">
          <dl className="m-0 border-t border-[var(--rule)]">
            {rows.map((row) => (
              <div key={row.label} className="grid sm:grid-cols-[12rem_1fr] gap-x-8 gap-y-1 py-5 border-b border-[var(--rule)]">
                <dt className="text-sm text-[var(--muted)]">{row.label}</dt>
                <dd className="m-0">
                  <p className="text-[17px] font-semibold">{row.value}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{row.meta}</p>
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 list-none p-0 m-0">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-link inline-flex items-center min-h-[44px]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setSignedOut(true);
              signOut();
            }}
            className="btn btn-ghost mt-10"
          >
            Sign out
          </button>
        </div>
      </section>
    </>
  );
}
