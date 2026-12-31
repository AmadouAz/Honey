import { router } from 'expo-router';
import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { CardBanner, PackCard } from '@/components/honey-ui';
import { PACKS } from '@/quiz';
import { useAppState } from '@/state';

export default function Quiz() {
  const { love } = useAppState();
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Quiz</Text>
        <Text style={styles.under}>Choisis un pack de cartes pour jouer à deux.</Text>
        <CardBanner title={`${love} t’a envoyé une carte`} text="Ne le laisse pas sans réponse" onPress={() => router.push('/pack?pack=entre-nous&koffi=1')} />
        <Text style={styles.section}>Packs disponibles</Text>
        {PACKS.map((p) => (
          <PackCard key={p.id} emoji={p.emoji} title={p.title} detail={p.detail} counter={p.isNew ? undefined : `${p.played} / ${p.cards.length + p.played}`} isNew={p.isNew} onPress={() => router.push(`/pack?pack=${p.id}`)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 12 },
  title: { fontFamily: theme.fonts.title, fontSize: 30, color: theme.colors.text },
  under: { fontFamily: theme.fonts.text, fontSize: 16, color: theme.colors.softText },
  section: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text, marginTop: 6 },
}));
