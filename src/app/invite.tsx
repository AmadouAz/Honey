import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

const CODE = '7K2 QF9';

export default function Invite() {
  const { amour, prenom } = useAppState();
  const [copie, setCopie] = useState(false);
  return (
    <Page
      retour={false}
      pied={
        <>
          <Button
            icone="whatsapp"
            onPress={async () => {
              const texte = `${prenom} t’invite sur Honey ! Code : ${CODE}`;
              await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(texte)}`).catch(() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(texte)}`));
              router.push('/invitation-sent');
            }}>
            Envoyer par WhatsApp
          </Button>
          <TextLink onPress={() => router.replace('/home')}>Plus tard</TextLink>
        </>
      }>
      <H1>Invite {amour}</H1>
      <Body>Honey se vit à deux. Ton lien ouvre l’app directement sur ton invitation.</Body>
      <View style={styles.code}>
        <View>
          <Text style={styles.legende}>Ou donne ce code</Text>
          <Text style={styles.valeur}>{CODE}</Text>
        </View>
        <Button
          variante="secondaire"
          onPress={async () => {
            await Clipboard.setStringAsync(CODE.replace(' ', ''));
            setCopie(true);
          }}>
          {copie ? 'Copié' : 'Copier'}
        </Button>
      </View>
      <View style={{ alignItems: 'center' }}>
        <Illus nom="avion" taille={220} />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  code: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  legende: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  valeur: { fontFamily: theme.fonts.titre, fontSize: 24, letterSpacing: 1, color: theme.colors.texte },
}));
