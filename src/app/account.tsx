import { router } from 'expo-router';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Compte() {
  const { amour } = useEtat();
  return (
    <Page
      etape={[3, 3]}
      centre
      pied={
        <>
          <Bouton onPress={() => router.push('/photo')}>Continuer avec Google</Bouton>
          <Bouton variante="secondaire" onPress={() => router.push('/photo')}>
            Continuer avec mon numéro
          </Bouton>
          <Text style={styles.mentions}>En continuant, tu acceptes les conditions d’utilisation et la politique de confidentialité.</Text>
        </>
      }>
      <Illus nom="enveloppe" taille={170} />
      <H1 centre>Bien joué, ta réponse est prête</H1>
      <Corps centre>Crée ton compte pour la garder et inviter {amour}. Aucun mot de passe à retenir.</Corps>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  mentions: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 20, color: theme.colors.texteDoux, marginTop: 4 },
}));
