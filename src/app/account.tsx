import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { useAuth } from '@/auth';
import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useSignIn } from '@/components/sign-in-buttons';
import { useAppState } from '@/state';

export default function Account() {
  const { love, joinCode } = useAppState();
  const { session } = useAuth();
  const { buttons, busy, error, setError, run, finish } = useSignIn({ createCouple: true });

  return (
    <Page
      step={[3, 3]}
      center
      footer={
        <>
          {session ? (
            <Button inactive={busy} onPress={() => run(async () => void setError(await finish()))}>Continuer</Button>
          ) : (
            buttons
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
  error: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.error },
  mentions: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText, marginTop: 4 },
}));
