import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icone } from '@/components/icone';
import { Bouton, Lien } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';

export default function HorsLigne() {
  const { theme } = useUnistyles();
  return (
    <Page
      centre
      pied={
        <>
          <Bouton onPress={() => router.back()}>Réessayer maintenant</Bouton>
          <Lien onPress={() => router.dismissTo('/accueil')}>Retour à l’accueil</Lien>
        </>
      }>
      <Illus nom="potEtourdi" taille={190} />
      <H1 centre>Le réseau fait une pause</H1>
      <Corps centre>Pas de souci : ton « tu me manques » partira tout seul dès que le réseau revient.</Corps>
      <View style={styles.carte}>
        <Icone nom="horloge" taille={22} couleur={theme.colors.lien} />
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
