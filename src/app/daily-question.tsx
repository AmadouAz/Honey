import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button, Field } from '@/components/honey-ui';
import { Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

const QUESTION = 'Quelle chanson te fait penser à nous ?';
const LOVE_ANSWER = 'Celle qu’on chantait au maquis le soir de notre premier rendez-vous.';

export default function DailyQuestion() {
  const { love } = useAppState();
  const { theme } = useUnistyles();
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <Page title="Question du jour" footer={<Button onPress={() => router.back()}>Continuer</Button>}>
        <Text style={styles.question}>{QUESTION}</Text>
        <View style={[styles.bubble, { backgroundColor: theme.colors.teal }]}>
          <Text style={[styles.bubbleName, { color: theme.colors.aqua }]}>{love}</Text>
          <Text style={[styles.bubbleText, { color: '#FFF8EC' }]}>{LOVE_ANSWER}</Text>
        </View>
        <View style={[styles.bubble, { backgroundColor: theme.colors.honeyTint, alignSelf: 'flex-end' }]}>
          <Text style={[styles.bubbleName, { color: theme.colors.honeyText }]}>Toi</Text>
          <Text style={[styles.bubbleText, { color: theme.colors.text }]}>{text}</Text>
        </View>
        <View style={{ alignItems: 'center', gap: 4, marginTop: 8 }}>
          <Illus name="joyfulPot" size={110} />
          <Text style={styles.streak}>Série : 5 jours</Text>
          <Text style={styles.compact}>Demain dans Honey : vos souvenirs à deux</Text>
        </View>
      </Page>
    );
  }

  return (
    <Page title="Question du jour" footer={<Button inactive={!text.trim()} onPress={() => setSent(true)}>Envoyer ma réponse</Button>}>
      <Text style={styles.question}>{QUESTION}</Text>
      <View style={styles.lock}>
        <Text style={styles.bubbleName}>Réponse de {love}</Text>
        <View style={styles.bar} />
        <View style={[styles.bar, { width: '60%' }]} />
        <View style={styles.row}>
          <Icon name="lock" size={14} color={theme.colors.linkColor} />
          <Text style={styles.compact}>Réponds pour voir la réponse de {love}.</Text>
        </View>
      </View>
      <Field label="Ta réponse" placeholder="Écris ta réponse…" value={text} onChangeText={setText} multiline style={{ minHeight: 130, textAlignVertical: 'top', paddingTop: 14 }} />
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  question: { fontFamily: theme.fonts.title, fontSize: 28, lineHeight: 32, color: theme.colors.text },
  lock: { gap: 8, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  bar: { height: 8, borderRadius: 4, backgroundColor: theme.colors.cardBorder },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  bubble: { padding: 14, borderRadius: 18, gap: 4, maxWidth: '92%' },
  bubbleName: { fontFamily: theme.fonts.boldText, fontSize: 14, color: theme.colors.text },
  bubbleText: { fontFamily: theme.fonts.text, fontSize: 16, lineHeight: 22 },
  streak: { fontFamily: theme.fonts.title, fontSize: 20, color: theme.colors.text },
}));
