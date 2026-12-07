import { Suspense, useState } from 'react';
import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { DEMO_REGISTRATION } from '@/data/demoTeam';

/**
 * DESIGN.md §5.14: the signed-in area. A slim side menu (team, pages, Sign out)
 * beside the page; on phones the menu becomes a row of tabs above it.
 */
export function AccountLayout() {
  const { account, signOut } = useDemoAuth();
  const [signedOut, setSignedOut] = useState(false);

  if (signedOut) return <Navigate to="/" replace />;
  if (!account) return <Navigate to="/sign-in" replace />;

  const isTeam = account.role === 'participant';
  const pages = isTeam
    ? [
        { to: '/dashboard', label: 'Overview', end: true },
        { to: '/dashboard/team', label: 'Team & venture' },
        { to: '/dashboard/deck', label: 'Pitch deck' },
      ]
    : [{ to: '/dashboard', label: 'Overview', end: true }];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `shrink-0 inline-flex items-center min-h-[44px] px-3 rounded-[var(--radius-md)] text-[15px] transition-colors ${
      isActive
        ? 'bg-[var(--stone)] text-[var(--ink)] font-semibold'
        : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--stone)]'
    }`;

  return (
    <section className="pt-[calc(var(--nav-height)+32px)] pb-[var(--section-y)]">
      <div className="container-editorial grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <aside className="lg:sticky lg:top-[calc(var(--nav-height)+32px)] lg:self-start flex flex-col gap-5 min-w-0">
          <div>
            <p className="text-[17px] font-semibold">{isTeam ? DEMO_REGISTRATION.team_name : account.name}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {isTeam ? `Team code ${DEMO_REGISTRATION.team_code}` : 'Organiser'}
            </p>
          </div>
          <nav aria-label="Your account" className="-mx-3 lg:mx-0">
            <ul className="flex lg:flex-col gap-1 overflow-x-auto list-none p-0 m-0 px-3 lg:px-0 lg:-mx-3">
              {pages.map((page) => (
                <li key={page.to}>
                  <NavLink to={page.to} end={page.end} className={linkClass}>
                    {page.label}
                  </NavLink>
                </li>
              ))}
              {!isTeam && (
                <li>
                  <NavLink to="/admin" className={linkClass}>
                    Verification desk
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => {
              setSignedOut(true);
              signOut();
            }}
            className="hidden lg:inline-flex self-start text-[15px] text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-4 min-h-[44px] items-center"
          >
            Sign out
          </button>
        </aside>

        <div className="min-w-0 lg:pt-1">
          {/* Own boundary, so switching pages keeps the side menu on screen. */}
          <Suspense fallback={<p className="py-10 text-sm text-[var(--muted)]">Loading…</p>}>
            <Outlet />
          </Suspense>
          <button
            type="button"
            onClick={() => {
              setSignedOut(true);
              signOut();
            }}
            className="lg:hidden btn btn-ghost mt-12"
          >
            Sign out
          </button>
        </div>
      </div>
    </section>
  );
}

/** Title block shared by the signed-in pages. */
export function AccountHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="pb-6 border-b border-[var(--rule)]">
      <h1 className="font-semibold tracking-[-0.03em] leading-[1.1] text-balance" style={{ fontSize: 'var(--text-h2)' }}>
        {title}
      </h1>
      {intro && <p className="mt-3 max-w-[60ch] text-[var(--muted)]">{intro}</p>}
    </header>
  );
}
