import { router } from 'expo-router';
import { useState } from 'react';
import { Platform } from 'react-native';

import { appleSignInEnabled, useAuth, type SignInResult } from '@/auth';
import { AppleLogo, Button, GoogleLogo } from '@/components/honey-ui';
import { useAppState } from '@/state';

/** Apple and Google sign-in buttons (Apple first on iOS), plus the shared busy/error state. */
export function useSignIn({ createCouple }: { createCouple: boolean }) {
  const { finishSignIn } = useAppState();
  const { signInWithGoogle, signInWithApple } = useAuth();
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const finish = async () => {
    const { next, error: failure } = await finishSignIn({ createCouple });
    if (next) router.replace(next);
    return failure;
  };
  const run = async (task: () => Promise<SignInResult | undefined>) => {
    setBusy(true);
    setError(undefined);
    const result = await task();
    if (result?.status === 'error') setError(result.message);
    setBusy(false);
  };
  const withProvider = (signIn: () => Promise<SignInResult>) =>
    run(async () => {
      const result = await signIn();
      if (result.status === 'signedIn') setError(await finish());
      return result;
    });

  const google = <Button key="google" variant="secondary" leading={<GoogleLogo />} inactive={busy} onPress={() => withProvider(signInWithGoogle)}>Se connecter avec Google</Button>;
  const apple = appleSignInEnabled && (
    <Button key="apple" variant="secondary" leading={<AppleLogo />} inactive={busy} onPress={() => withProvider(signInWithApple)}>Se connecter avec Apple</Button>
  );
  const buttons = Platform.OS === 'ios' ? [apple, google] : [google, apple];

  return { buttons, busy, error, setError, run, finish };
}
