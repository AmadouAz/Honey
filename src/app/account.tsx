import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useAuth } from '@/auth';
import { Button, Field, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Account() {
  const { love, joinCode, finishSignIn } = useAppState();
  const { session, sendEmailCode, verifyEmailCode, signInWithPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const run = async (task: () => Promise<string | undefined>) => {
    setBusy(true);
    setError(await task());
    setBusy(false);
  };
  const finish = () =>
    run(async () => {
      const { next, error: failure } = await finishSignIn();
      if (next) router.replace(next);
      return failure;
    });
  const send = () =>
    run(async () => {
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) return 'Entre une adresse e-mail valide';
      if (__DEV__ && password) {
        const failure = await signInWithPassword(email.trim(), password);
        if (failure) return failure;
        const { next, error: finishError } = await finishSignIn();
        if (next) router.replace(next);
        return finishError;
      }
      const failure = await sendEmailCode(email.trim());
      if (!failure) setSent(true);
      return failure;
    });
  const verify = () =>
    run(async () => {
      const failure = await verifyEmailCode(email.trim(), code.trim());
      if (failure) return 'Code incorrect ou expiré';
      const { next, error: finishError } = await finishSignIn();
      if (next) router.replace(next);
      return finishError;
    });

  return (
    <Page
      step={[3, 3]}
      center
      footer={
        <>
          {session ? (
            <Button inactive={busy} onPress={finish}>Continuer</Button>
          ) : sent ? (
            <>
              <Button inactive={busy || code.trim().length < 6} onPress={verify}>Valider</Button>
              <TextLink onPress={() => { setSent(false); setCode(''); setError(undefined); }}>Changer d’adresse e-mail</TextLink>
            </>
          ) : (
            <>
              <Button inactive={busy} onPress={send}>Recevoir mon code</Button>
              {/* Google, Apple and phone sign-in plug in here later */}
              <Button variant="secondary" inactive>Continuer avec Google (bientôt)</Button>
            </>
          )}
          <Text style={styles.mentions}>En continuant, tu acceptes les conditions d’utilisation et la politique de confidentialité.</Text>
        </>
      }>
      <Illus name="envelope" size={170} />
      <H1 center>{joinCode ? 'Dernière étape pour rejoindre ton partenaire' : 'Bien joué, ta réponse est prête'}</H1>
      <Body center>{joinCode ? 'Crée ton compte pour rejoindre votre espace.' : `Crée ton compte pour la garder et inviter ${love}.`} Aucun mot de passe à retenir.</Body>
      {!session && !sent && <Field label="Ton e-mail" placeholder="toi@exemple.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="emailAddress" value={email} onChangeText={(t) => { setEmail(t); setError(undefined); }} error={error} />}
      {__DEV__ && !session && !sent && <Field label="Mot de passe (test, mode dev)" placeholder="Laisse vide pour recevoir un code" secureTextEntry autoCapitalize="none" value={password} onChangeText={setPassword} />}
      {!session && sent && <Field label="Code reçu par e-mail" placeholder="123456" keyboardType="number-pad" textContentType="oneTimeCode" maxLength={6} value={code} onChangeText={(t) => { setCode(t); setError(undefined); }} error={error} />}
      {session && !!error && <Text style={styles.mentions}>{error}</Text>}
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  mentions: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText, marginTop: 4 },
}));
