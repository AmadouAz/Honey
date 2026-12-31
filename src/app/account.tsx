import { router } from 'expo-router';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Account() {
  const { amour } = useAppState();
  return (
    <Page
      etape={[3, 3]}
      centre
      pied={
        <>
          <Button onPress={() => router.push('/photo')}>Continuer avec Google</Button>
          <Button variante="secondaire" onPress={() => router.push('/photo')}>
            Continuer avec mon numéro
          </Button>
          <Text style={styles.mentions}>En continuant, tu acceptes les conditions d’utilisation et la politique de confidentialité.</Text>
        </>
      }>
      <Illus nom="enveloppe" taille={170} />
      <H1 centre>Bien joué, ta réponse est prête</H1>
      <Body centre>Crée ton compte pour la garder et inviter {amour}. Aucun mot de passe à retenir.</Body>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  mentions: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 20, color: theme.colors.texteDoux, marginTop: 4 },
}));
