import * as Clipboard from 'expo-clipboard';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { supabase } from '@/supabase';
import { useAppState } from '@/state';

export default function Invite() {
  const { love, firstName } = useAppState();
  const [copied, setCopied] = useState(false);
  const { data: code } = useQuery({
    queryKey: ['invite-code'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_invite_code');
      if (error) throw error;
      return data as string;
    },
  });
  const CODE = code ? `${code.slice(0, 5)} ${code.slice(5)}` : '…';
  return (
    <Page
      back={false}
      footer={
        <>
          <Button
            icon="whatsapp"
            inactive={!code}
            onPress={async () => {
              const text = `${firstName} t’invite sur Honey ! Code : ${CODE}`;
              await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(text)}`).catch(() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(text)}`));
              router.push('/invitation-sent');
            }}>
            Envoyer par WhatsApp
          </Button>
          <TextLink onPress={() => router.push('/invitation-pending')}>Plus tard</TextLink>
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
          inactive={!code}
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
