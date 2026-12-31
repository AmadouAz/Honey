import { router } from 'expo-router';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Account() {
  const { love } = useAppState();
  return (
    <Page
      step={[3, 3]}
      center
      footer={
        <>
          <Button onPress={() => router.push('/photo')}>Continuer avec Google</Button>
          <Button variant="secondary" onPress={() => router.push('/photo')}>
            Continuer avec mon numéro
          </Button>
          <Text style={styles.mentions}>En continuant, tu acceptes les conditions d’utilisation et la politique de confidentialité.</Text>
        </>
      }>
      <Illus name="envelope" size={170} />
      <H1 center>Bien joué, ta réponse est prête</H1>
      <Body center>Crée ton compte pour la garder et inviter {love}. Aucun mot de passe à retenir.</Body>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  mentions: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, color: theme.colors.softText, marginTop: 4 },
}));
