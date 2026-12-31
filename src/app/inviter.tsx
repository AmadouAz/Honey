import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton, Lien } from '@/components/honey-ui';
import { Corps, H1, Illus, Page } from '@/components/page';
import { useEtat } from '@/etat';

const CODE = '7K2 QF9';

export default function Inviter() {
  const { amour, prenom } = useEtat();
  const [copie, setCopie] = useState(false);
  return (
    <Page
      retour={false}
      pied={
        <>
          <Bouton
            icone="whatsapp"
            onPress={async () => {
              const texte = `${prenom} t’invite sur Honey ! Code : ${CODE}`;
              await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(texte)}`).catch(() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(texte)}`));
              router.push('/invitation-envoyee');
            }}>
            Envoyer par WhatsApp
          </Bouton>
          <Lien onPress={() => router.replace('/accueil')}>Plus tard</Lien>
        </>
      }>
      <H1>Invite {amour}</H1>
      <Corps>Honey se vit à deux. Ton lien ouvre l’app directement sur ton invitation.</Corps>
      <View style={styles.code}>
        <View>
          <Text style={styles.legende}>Ou donne ce code</Text>
          <Text style={styles.valeur}>{CODE}</Text>
        </View>
        <Bouton
          variante="secondaire"
          onPress={async () => {
            await Clipboard.setStringAsync(CODE.replace(' ', ''));
            setCopie(true);
          }}>
          {copie ? 'Copié' : 'Copier'}
        </Bouton>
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
