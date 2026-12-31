import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Memory } from '@/components/honey-ui';
import { Illus } from '@/components/page';
import { useAppState } from '@/state';

export default function Memories() {
  const { hellos, love } = useAppState();
  const days = [...new Set(hellos.map((c) => c.dayName))];
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Souvenirs</Text>
        <Text style={styles.under}>{hellos.length ? 'Tous vos petits signes, du plus récent au plus ancien.' : 'Vos petits signes apparaîtront ici.'}</Text>
        {hellos.length === 0 ? (
          <View style={styles.empty}>
            <Illus name="envelope" size={120} />
            <Text style={styles.emptyTitle}>Aucun coucou pour l’instant</Text>
            <Text style={styles.under}>Envoie un petit dessin à {love}, il restera ici.</Text>
            <Button onPress={() => router.push('/hello')}>✏️ Envoyer un coucou</Button>
          </View>
        ) : (
          days.map((dayName) => (
            <View key={dayName} style={{ gap: 10 }}>
              <Text style={styles.dayName}>{dayName}</Text>
              {hellos
                .filter((c) => c.dayName === dayName)
                .map((c) => (
                  <Memory key={c.id} direction={c.direction} title={c.direction === 'received' ? `Reçu de ${love}` : `Envoyé à ${love}`} detail={`Un dessin · ${c.hour}`} onPress={() => router.push(`/hello-received?id=${c.id}`)} />
                ))}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 12 },
  title: { fontFamily: theme.fonts.title, fontSize: 30, color: theme.colors.text },
  under: { fontFamily: theme.fonts.text, fontSize: 15, lineHeight: 20, color: theme.colors.softText },
  dayName: { fontFamily: theme.fonts.boldText, fontSize: 15, color: theme.colors.softText, marginTop: 6 },
  empty: { alignItems: 'center', gap: 10, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  emptyTitle: { fontFamily: theme.fonts.title, fontSize: 20, color: theme.colors.text },
}));
