import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button, Field } from '@/components/honey-ui';
import { Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

const QUESTION = 'Quelle chanson te fait penser à nous ?';
const REPONSE_AMOUR = 'Celle qu’on chantait au maquis le soir de notre premier rendez-vous.';

export default function DailyQuestion() {
  const { amour } = useAppState();
  const { theme } = useUnistyles();
  const [texte, setTexte] = useState('');
  const [envoyee, setEnvoyee] = useState(false);

  if (envoyee) {
    return (
      <Page titre="Question du jour" pied={<Button onPress={() => router.back()}>Continuer</Button>}>
        <Text style={styles.question}>{QUESTION}</Text>
        <View style={[styles.bulle, { backgroundColor: theme.colors.teal }]}>
          <Text style={[styles.bulleNom, { color: theme.colors.aqua }]}>{amour}</Text>
          <Text style={[styles.bulleTexte, { color: '#FFF8EC' }]}>{REPONSE_AMOUR}</Text>
        </View>
        <View style={[styles.bulle, { backgroundColor: theme.colors.mielTeinte, alignSelf: 'flex-end' }]}>
          <Text style={[styles.bulleNom, { color: theme.colors.texteMiel }]}>Toi</Text>
          <Text style={[styles.bulleTexte, { color: theme.colors.texte }]}>{texte}</Text>
        </View>
        <View style={{ alignItems: 'center', gap: 4, marginTop: 8 }}>
          <Illus nom="potJoie" taille={110} />
          <Text style={styles.serie}>Série : 5 jours</Text>
          <Text style={styles.petit}>Demain dans Honey : vos souvenirs à deux</Text>
        </View>
      </Page>
    );
  }

  return (
    <Page titre="Question du jour" pied={<Button desactive={!texte.trim()} onPress={() => setEnvoyee(true)}>Envoyer ma réponse</Button>}>
      <Text style={styles.question}>{QUESTION}</Text>
      <View style={styles.verrou}>
        <Text style={styles.bulleNom}>Réponse de {amour}</Text>
        <View style={styles.barre} />
        <View style={[styles.barre, { width: '60%' }]} />
        <View style={styles.ligne}>
          <Icon nom="cadenas" taille={14} couleur={theme.colors.lien} />
          <Text style={styles.petit}>Réponds pour voir la réponse de {amour}.</Text>
        </View>
      </View>
      <Field label="Ta réponse" placeholder="Écris ta réponse…" value={texte} onChangeText={setTexte} multiline style={{ minHeight: 130, textAlignVertical: 'top', paddingTop: 14 }} />
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  question: { fontFamily: theme.fonts.titre, fontSize: 28, lineHeight: 32, color: theme.colors.texte },
  verrou: { gap: 8, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  barre: { height: 8, borderRadius: 4, backgroundColor: theme.colors.bordCarte },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  bulle: { padding: 14, borderRadius: 18, gap: 4, maxWidth: '92%' },
  bulleNom: { fontFamily: theme.fonts.texteGras, fontSize: 14, color: theme.colors.texte },
  bulleTexte: { fontFamily: theme.fonts.texte, fontSize: 16, lineHeight: 22 },
  serie: { fontFamily: theme.fonts.titre, fontSize: 20, color: theme.colors.texte },
}));
