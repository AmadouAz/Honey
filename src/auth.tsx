import { GoogleSignin } from '@react-native-google-signin/google-signin';
import type { Session } from '@supabase/supabase-js';
import * as AppleAuthentication from 'expo-apple-authentication';
import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState, Platform } from 'react-native';

import { supabase } from '@/supabase';

export type SignInResult = { status: 'signedIn' } | { status: 'cancelled' } | { status: 'error'; message: string };

const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
const googleIosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
GoogleSignin.configure({ webClientId: googleWebClientId, iosClientId: googleIosClientId });

/** Sign in with Apple needs the capability in the build (`ios.usesAppleSignIn` in app.json). */
export const appleSignInEnabled = Platform.OS === 'ios' && Constants.expoConfig?.ios?.usesAppleSignIn === true;

const failure = (e: unknown, fallback: string): SignInResult => ({ status: 'error', message: e instanceof Error ? e.message : fallback });

async function signInWithGoogle(): Promise<SignInResult> {
  if (!googleWebClientId || !googleIosClientId) return { status: 'error', message: 'Identifiants Google manquants (voir .env.local).' };
  try {
    const response = await GoogleSignin.signIn();
    if (response.type === 'cancelled') return { status: 'cancelled' };
    const token = response.data.idToken;
    if (!token) return { status: 'error', message: 'Google n’a pas renvoyé de jeton.' };
    const { error } = await supabase.auth.signInWithIdToken({ provider: 'google', token });
    return error ? { status: 'error', message: error.message } : { status: 'signedIn' };
  } catch (e) {
    return failure(e, 'Connexion Google impossible.');
  }
}

async function signInWithApple(): Promise<SignInResult> {
  try {
    // Apple receives the hashed nonce, Supabase the raw one, so the token cannot be replayed.
    const nonce = Crypto.randomUUID();
    const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, nonce);
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [AppleAuthentication.AppleAuthenticationScope.FULL_NAME, AppleAuthentication.AppleAuthenticationScope.EMAIL],
      nonce: hashed,
    });
    if (!credential.identityToken) return { status: 'error', message: 'Apple n’a pas renvoyé de jeton.' };
    const { error } = await supabase.auth.signInWithIdToken({ provider: 'apple', token: credential.identityToken, nonce });
    return error ? { status: 'error', message: error.message } : { status: 'signedIn' };
  } catch (e) {
    if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return { status: 'cancelled' };
    return failure(e, 'Connexion Apple impossible.');
  }
}

type Auth = {
  session: Session | null;
  /** false until the persisted session has been read from storage */
  ready: boolean;
  signInWithGoogle: () => Promise<SignInResult>;
  signInWithApple: () => Promise<SignInResult>;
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
      signInWithGoogle,
      signInWithApple,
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
