import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, KeyRound, MailCheck, RefreshCw } from 'lucide-react';
import { supabase } from '@/lib/supabase';

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

interface AuthPanelProps {
  title: string;
  subtitle: string;
  defaultMode?: 'signin' | 'signup';
  redirectPath?: string;
}

export function AuthPanel({
  title,
  subtitle,
  defaultMode = 'signin',
  redirectPath = '/portal',
}: AuthPanelProps) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [needsEmailConfirm, setNeedsEmailConfirm] = useState(false);

  const redirectTo =
    typeof window !== 'undefined' ? `${window.location.origin}${redirectPath}` : undefined;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const searchParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const oauthErr =
      searchParams.get('error_description') || hashParams.get('error_description');
    if (oauthErr) {
      setErrorMsg(oauthErr);
    }
  }, []);

  async function handleGoogleAuth() {
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: {
            prompt: 'select_account',
          },
        },
      });
      if (error) throw error;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed.';
      if (msg.toLowerCase().includes('not enabled')) {
        setErrorMsg(
          'Google Sign-In is configured on this portal, but the Google OAuth Client ID and Secret still need to be enabled in Supabase Dashboard -> Authentication -> Providers -> Google.'
        );
      } else {
        setErrorMsg(msg);
      }
      setSubmitting(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo,
        });
        if (error) throw error;
        setInfoMsg(`Password reset instructions have been sent to ${cleanEmail}.`);
      } else if (mode === 'signup') {
        if (password.length < 8) {
          throw new Error('Password must be at least 8 characters.');
        }
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { emailRedirectTo: redirectTo },
        });
        if (error) throw error;
        if (!data.session) {
          setNeedsEmailConfirm(true);
          setInfoMsg(
            `Account created for ${cleanEmail}. Check your email and click the confirmation link to continue.`
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    if (!email.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim().toLowerCase(),
        options: { emailRedirectTo: redirectTo },
      });
      if (error) throw error;
      setInfoMsg(`Verification email resent to ${email.trim().toLowerCase()}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not resend verification email.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 sm:p-8 max-w-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-dark)]">{title}</h2>
          <p className="text-sm text-[var(--text-dark-muted)] mt-1">{subtitle}</p>
        </div>
        <div className="inline-flex rounded-md border border-[var(--border-light)] bg-[var(--bg-paper)] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg(null);
              setInfoMsg(null);
            }}
            className={`px-3 py-1.5 rounded transition-colors ${
              mode === 'signin'
                ? 'bg-[var(--brand-accent)] text-white'
                : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg(null);
              setInfoMsg(null);
            }}
            className={`px-3 py-1.5 rounded transition-colors ${
              mode === 'signup'
                ? 'bg-[var(--brand-accent)] text-white'
                : 'text-[var(--text-dark-muted)] hover:text-[var(--text-dark)]'
            }`}
          >
            Create Account
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-[var(--brand-accent-border)] bg-[var(--brand-accent-soft)] px-4 py-3 text-sm text-[var(--brand-accent)]"
        >
          {errorMsg}
        </div>
      )}

      {infoMsg && (
        <div className="mb-4 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-paper)] px-4 py-3 text-sm text-[var(--text-dark)] flex items-start gap-2.5">
          <MailCheck className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p>{infoMsg}</p>
            {needsEmailConfirm && (
              <button
                type="button"
                disabled={submitting}
                onClick={handleResend}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-accent)] underline"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Resend verification link
              </button>
            )}
          </div>
        </div>
      )}

      {mode !== 'reset' && (
        <div className="mb-5 space-y-4">
          <button
            type="button"
            disabled={submitting}
            onClick={handleGoogleAuth}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-4 py-2.5 text-sm font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)] transition-colors disabled:opacity-60"
          >
            <GoogleMark />
            <span>
              {mode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
            </span>
          </button>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-[var(--border-light)] w-full" />
            <span className="bg-[var(--bg-card)] px-3 text-xs text-[var(--text-dark-muted)] whitespace-nowrap">
              or continue with email
            </span>
            <div className="border-t border-[var(--border-light)] w-full" />
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="auth-email"
            className="block text-sm font-semibold text-[var(--text-dark)] mb-1.5"
          >
            Team Lead or Official Email
          </label>
          <input
            id="auth-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@university.edu"
            className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm text-[var(--text-dark)] focus:outline-none focus:border-[var(--brand-accent)]"
          />
        </div>

        {mode !== 'reset' && (
          <div>
            <label
              htmlFor="auth-password"
              className="block text-sm font-semibold text-[var(--text-dark)] mb-1.5"
            >
              Password {mode === 'signup' ? '(minimum 8 characters)' : ''}
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={mode === 'signup' ? 8 : 6}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm text-[var(--text-dark)] focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors disabled:opacity-60"
          >
            {mode === 'signup' ? (
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <KeyRound className="w-4 h-4" aria-hidden="true" />
            )}
            <span>
              {submitting
                ? 'Working...'
                : mode === 'signup'
                  ? 'Create Team Account'
                  : mode === 'reset'
                    ? 'Send Reset Link'
                    : 'Sign In'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode(mode === 'reset' ? 'signin' : 'reset');
              setErrorMsg(null);
              setInfoMsg(null);
            }}
            className="text-xs font-medium text-[var(--text-dark-muted)] hover:text-[var(--brand-accent)] underline"
          >
            {mode === 'reset' ? 'Back to Sign In' : 'Forgot password?'}
          </button>
        </div>
      </form>
    </div>
  );
}
