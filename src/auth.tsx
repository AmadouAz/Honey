import type { Session } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { supabase } from '@/supabase';

type Auth = {
  session: Session | null;
  /** false until the persisted session has been read from storage */
  ready: boolean;
  /** Each method resolves to an error message, or undefined on success. */
  sendEmailCode: (email: string) => Promise<string | undefined>;
  verifyEmailCode: (email: string, code: string) => Promise<string | undefined>;
  /** Development only: sign in a dashboard-created test account, no email involved. */
  signInWithPassword: (email: string, password: string) => Promise<string | undefined>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  // Refresh tokens only while the app is in the foreground.
  useEffect(() => {
    supabase.auth.startAutoRefresh();
    const sub = AppState.addEventListener('change', (status) => {
      if (status === 'active') supabase.auth.startAutoRefresh();
      else supabase.auth.stopAutoRefresh();
    });
    return () => {
      sub.remove();
      supabase.auth.stopAutoRefresh();
    };
  }, []);

  const value = useMemo<Auth>(
    () => ({
      session,
      ready,
      sendEmailCode: async (email) => (await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: true } })).error?.message,
      verifyEmailCode: async (email, code) => (await supabase.auth.verifyOtp({ email, token: code, type: 'email' })).error?.message,
      signInWithPassword: async (email, password) => (await supabase.auth.signInWithPassword({ email, password })).error?.message,
      signOut: async () => void (await supabase.auth.signOut()),
    }),
    [session, ready],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}
