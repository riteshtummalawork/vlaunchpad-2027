import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { DEMO_ACCOUNTS, DEMO_SESSION_KEY, type DemoAccount } from '@/config/demoAuth';

/** Demo sign-in (DESIGN.md §5.13). Separate from the Supabase AuthProvider, which stays untouched. */
interface DemoAuthValue {
  account: DemoAccount | null;
  signIn: (email: string, password: string) => boolean;
  signOut: () => void;
}

const DemoAuthContext = createContext<DemoAuthValue | null>(null);

function findAccount(email: string): DemoAccount | null {
  const needle = email.trim().toLowerCase();
  return DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === needle) ?? null;
}

function restoreSession(): DemoAccount | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { email?: unknown };
    return typeof parsed.email === 'string' ? findAccount(parsed.email) : null;
  } catch {
    return null;
  }
}

export function DemoAuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<DemoAccount | null>(restoreSession);

  const signIn = useCallback((email: string, password: string) => {
    const match = findAccount(email);
    if (!match || match.password !== password) return false;
    window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify({ email: match.email }));
    setAccount(match);
    return true;
  }, []);

  const signOut = useCallback(() => {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
    setAccount(null);
  }, []);

  return <DemoAuthContext.Provider value={{ account, signIn, signOut }}>{children}</DemoAuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDemoAuth() {
  const ctx = useContext(DemoAuthContext);
  if (!ctx) throw new Error('useDemoAuth must be used inside DemoAuthProvider');
  return ctx;
}
