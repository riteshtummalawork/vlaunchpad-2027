import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import type { ReviewerProfileRow } from '@/lib/database.types';
import { getMyReviewerProfile } from '@/services/launchpadDb';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  reviewerProfile: ReviewerProfileRow | null;
  loading: boolean;
  refreshReviewerProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [reviewerProfile, setReviewerProfile] = useState<ReviewerProfileRow | null>(null);
  const [loading, setLoading] = useState(true);

  const loadReviewer = useCallback(async (userId: string | undefined) => {
    if (!userId) {
      setReviewerProfile(null);
      return;
    }
    const profile = await getMyReviewerProfile(userId);
    setReviewerProfile(profile);
  }, []);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      await loadReviewer(data.session?.user?.id);
      if (active) setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession ?? null);
      loadReviewer(nextSession?.user?.id);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [loadReviewer]);

  const refreshReviewerProfile = useCallback(async () => {
    await loadReviewer(session?.user?.id);
  }, [loadReviewer, session?.user?.id]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setSession(null);
    setReviewerProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        reviewerProfile,
        loading,
        refreshReviewerProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
