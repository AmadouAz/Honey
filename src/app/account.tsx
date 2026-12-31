import * as AppleAuthentication from 'expo-apple-authentication';
import { router } from 'expo-router';
import { useState } from 'react';
import { Platform, Text } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { appleSignInEnabled, useAuth, type SignInResult } from '@/auth';
import { Button, GoogleLogo } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Account() {
  const { love, joinCode, finishSignIn } = useAppState();
  const { session, signInWithGoogle, signInWithApple } = useAuth();
  const { rt } = useUnistyles();
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const finish = async () => {
    const { next, error: failure } = await finishSignIn();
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
    <AppleAuthentication.AppleAuthenticationButton
      key="apple"
      buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
      buttonStyle={rt.colorScheme === 'dark' ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
      cornerRadius={18}
      style={styles.apple}
      onPress={() => withProvider(signInWithApple)}
    />
  );

  return (
    <Page
      step={[3, 3]}
      center
      footer={
        <>
          {session ? (
            <Button inactive={busy} onPress={() => run(async () => void setError(await finish()))}>Continuer</Button>
          ) : (
            <>
              {Platform.OS === 'ios' ? [apple, google] : [google, apple]}
            </>
          )}
          {!!error && <Text style={styles.error}>{error}</Text>}
          <Text style={styles.mentions}>En continuant, tu acceptes les conditions d’utilisation et la politique de confidentialité.</Text>
        </>
      }>
      <Illus name="envelope" size={170} />
      <H1 center>{joinCode ? 'Dernière étape pour rejoindre ton partenaire' : 'Bien joué, ta réponse est prête'}</H1>
      <Body center>{joinCode ? 'Crée ton compte pour rejoindre votre espace.' : `Crée ton compte pour la garder et inviter ${love}.`} Aucun mot de passe à retenir.</Body>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  apple: { height: 56, alignSelf: 'stretch' },
  error: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.error },
  mentions: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText, marginTop: 4 },
}));
