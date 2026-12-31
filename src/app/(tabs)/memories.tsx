import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Memory } from '@/components/honey-ui';
import { Illus } from '@/components/page';
import { useAppState } from '@/state';

export default function Souvenirs() {
  const { coucous, amour } = useAppState();
  const jours = [...new Set(coucous.map((c) => c.jour))];
  return (
    <SafeAreaView edges={['top']} style={styles.ecran}>
      <ScrollView contentContainerStyle={styles.contenu}>
        <Text style={styles.titre}>Souvenirs</Text>
        <Text style={styles.sous}>{coucous.length ? 'Tous vos petits signes, du plus récent au plus ancien.' : 'Vos petits signes apparaîtront ici.'}</Text>
        {coucous.length === 0 ? (
          <View style={styles.vide}>
            <Illus nom="enveloppe" taille={120} />
            <Text style={styles.videTitre}>Aucun coucou pour l’instant</Text>
            <Text style={styles.sous}>Envoie un petit dessin à {amour}, il restera ici.</Text>
            <Button onPress={() => router.push('/hello')}>✏️ Envoyer un coucou</Button>
          </View>
        ) : (
          jours.map((jour) => (
            <View key={jour} style={{ gap: 10 }}>
              <Text style={styles.jour}>{jour}</Text>
              {coucous
                .filter((c) => c.jour === jour)
                .map((c) => (
                  <Memory key={c.id} sens={c.sens} titre={c.sens === 'recu' ? `Reçu de ${amour}` : `Envoyé à ${amour}`} detail={`Un dessin · ${c.heure}`} onPress={() => router.push(`/hello-received?id=${c.id}`)} />
                ))}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  contenu: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 12 },
  titre: { fontFamily: theme.fonts.titre, fontSize: 30, color: theme.colors.texte },
  sous: { fontFamily: theme.fonts.texte, fontSize: 15, lineHeight: 20, color: theme.colors.texteDoux },
  jour: { fontFamily: theme.fonts.texteGras, fontSize: 15, color: theme.colors.texteDoux, marginTop: 6 },
  vide: { alignItems: 'center', gap: 10, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  videTitre: { fontFamily: theme.fonts.titre, fontSize: 20, color: theme.colors.texte },
}));
