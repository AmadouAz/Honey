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
  const { love, firstName } = useAppState();
  const [copied, setCopied] = useState(false);
  return (
    <Page
      back={false}
      footer={
        <>
          <Button
            icon="whatsapp"
            onPress={async () => {
              const text = `${firstName} t’invite sur Honey ! Code : ${CODE}`;
              await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(text)}`).catch(() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(text)}`));
              router.push('/invitation-sent');
            }}>
            Envoyer par WhatsApp
          </Button>
          <TextLink onPress={() => router.replace('/home')}>Plus tard</TextLink>
        </>
      }>
      <H1>Invite {love}</H1>
      <Body>Honey se vit à deux. Ton lien ouvre l’app directement sur ton invitation.</Body>
      <View style={styles.code}>
        <View>
          <Text style={styles.caption}>Ou donne ce code</Text>
          <Text style={styles.value}>{CODE}</Text>
        </View>
        <Button
          variant="secondary"
          onPress={async () => {
            await Clipboard.setStringAsync(CODE.replace(' ', ''));
            setCopied(true);
          }}>
          {copied ? 'Copié' : 'Copier'}
        </Button>
      </View>
      <View style={{ alignItems: 'center' }}>
        <Illus name="plane" size={220} />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  code: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  caption: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  value: { fontFamily: theme.fonts.title, fontSize: 24, letterSpacing: 1, color: theme.colors.text },
}));
