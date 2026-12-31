import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';

export default function Offline() {
  const { theme } = useUnistyles();
  return (
    <Page
      centre
      pied={
        <>
          <Button onPress={() => router.back()}>Réessayer maintenant</Button>
          <TextLink onPress={() => router.dismissTo('/home')}>Retour à l’accueil</TextLink>
        </>
      }>
      <Illus nom="potEtourdi" taille={190} />
      <H1 centre>Le réseau fait une pause</H1>
      <Body centre>Pas de souci : ton « tu me manques » partira tout seul dès que le réseau revient.</Body>
      <View style={styles.carte}>
        <Icon nom="horloge" taille={22} couleur={theme.colors.lien} />
        <View>
          <Text style={styles.titre}>En attente d’envoi</Text>
          <Text style={styles.petit}>Tu me manques, 18 h 42</Text>
        </View>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  carte: { flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch', padding: 14, borderRadius: 18, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  titre: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
}));
