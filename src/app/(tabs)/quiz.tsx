import { router } from 'expo-router';
import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { CardBanner, PackCard } from '@/components/honey-ui';
import { PACKS } from '@/quiz';
import { useAppState } from '@/state';

export default function Quiz() {
  const { amour } = useAppState();
  return (
    <SafeAreaView edges={['top']} style={styles.ecran}>
      <ScrollView contentContainerStyle={styles.contenu}>
        <Text style={styles.titre}>Quiz</Text>
        <Text style={styles.sous}>Choisis un pack de cartes pour jouer à deux.</Text>
        <CardBanner titre={`${amour} t’a envoyé une carte`} texte="Ne le laisse pas sans réponse" onPress={() => router.push('/pack?pack=entre-nous&koffi=1')} />
        <Text style={styles.section}>Packs disponibles</Text>
        {PACKS.map((p) => (
          <PackCard key={p.id} emoji={p.emoji} titre={p.titre} detail={p.detail} compteur={p.nouveau ? undefined : `${p.jouees} / ${p.cartes.length + p.jouees}`} nouveau={p.nouveau} onPress={() => router.push(`/pack?pack=${p.id}`)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  contenu: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 12 },
  titre: { fontFamily: theme.fonts.titre, fontSize: 30, color: theme.colors.texte },
  sous: { fontFamily: theme.fonts.texte, fontSize: 16, color: theme.colors.texteDoux },
  section: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte, marginTop: 6 },
}));
