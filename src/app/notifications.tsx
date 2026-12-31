import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function Notifications() {
  const { amour } = useAppState();
  const { theme } = useUnistyles();
  const fin = () => router.replace('/home');
  return (
    <Page retour={false} centre pied={<Button onPress={fin}>Oui, me prévenir</Button>}>
      <Illus nom="coeurs" taille={170} />
      <H1 centre>Savoir quand {amour} pense à toi ?</H1>
      <Body centre>Honey te prévient seulement pour les moments à deux : un « tu me manques », une réponse de {amour}.</Body>
      <View style={styles.ligne}>
        <Icon nom="notif" taille={20} couleur={theme.colors.lien} />
        <Text style={styles.petit}>Vibration douce sur son téléphone</Text>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.lien },
}));
