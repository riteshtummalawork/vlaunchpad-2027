import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { DEMO_ACCOUNTS } from '@/config/demoAuth';

const inputClass =
  'w-full h-12 px-4 rounded-[var(--radius-md)] border border-[var(--rule-strong)] bg-[var(--white)] text-base text-[var(--ink)] focus:outline-none focus-visible:outline-3 focus-visible:outline-[var(--accent)]';

/** DESIGN.md §5.13: demo sign-in. */
export default function SignInPage() {
  usePageMeta({ title: 'Sign in', description: 'Sign in to your V-LaunchPad 2027 team account.', path: '/sign-in' });
  const { account, signIn } = useDemoAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  if (account) return <Navigate to="/dashboard" replace />;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (signIn(email, password)) {
      navigate('/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <>
      <PageHeader title="Sign in" subtitle="Use your team account to see your registration and next steps." breadcrumbLabel="Sign in" />
      <section className="py-[var(--section-y)]">
        <div className="container-editorial">
          <form onSubmit={onSubmit} noValidate className="max-w-[420px] flex flex-col gap-5">
            <div>
              <label htmlFor="signin-email" className="block text-sm font-semibold mb-2">
                Email
              </label>
              <input
                id="signin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={error || undefined}
                aria-describedby={error ? 'signin-error' : undefined}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="signin-password" className="block text-sm font-semibold mb-2">
                Password
              </label>
              <input
                id="signin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={error || undefined}
                aria-describedby={error ? 'signin-error' : undefined}
                className={inputClass}
              />
            </div>
            {error && (
              <p id="signin-error" role="alert" className="text-[15px] text-[var(--accent)]">
                That email and password don't match a team account. Check both and try again.
              </p>
            )}
            <button type="submit" className="btn btn-primary self-start">
              Sign in
            </button>
          </form>

          {import.meta.env.DEV && (
            <div className="mt-10 max-w-[420px] pt-6 border-t border-[var(--rule)] text-sm text-[var(--muted)]">
              <p className="font-medium text-[var(--ink)]">Demo accounts (shown in development only)</p>
              <ul className="mt-2 space-y-1 list-none p-0 m-0 tabular">
                {DEMO_ACCOUNTS.map((a) => (
                  <li key={a.email}>
                    {a.email} / {a.password} ({a.role})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
