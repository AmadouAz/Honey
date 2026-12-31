import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icone } from '@/components/icone';
import { Bouton } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function Notifs() {
  const { amour } = useEtat();
  const { theme } = useUnistyles();
  const fin = () => router.replace('/accueil');
  return (
    <Page retour={false} centre pied={<Bouton onPress={fin}>Oui, me prévenir</Bouton>}>
      <Illus nom="coeurs" taille={170} />
      <H1 centre>Savoir quand {amour} pense à toi ?</H1>
      <Corps centre>Honey te prévient seulement pour les moments à deux : un « tu me manques », une réponse de {amour}.</Corps>
      <View style={styles.ligne}>
        <Icone nom="notif" taille={20} couleur={theme.colors.lien} />
        <Text style={styles.petit}>Vibration douce sur son téléphone</Text>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.lien },
}));
