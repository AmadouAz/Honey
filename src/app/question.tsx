import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icone } from '@/components/icone';
import { Bouton, Champ, Pastille } from '@/components/honey-ui';
import { Page, H1 } from '@/components/page';
import { useEtat } from '@/etat';

const IDEES = ['☀️ Ses messages du matin', '📞 Sa voix au téléphone', '😄 Ses blagues'];

export default function Question() {
  const { amour, reponse, maj } = useEtat();
  const { theme } = useUnistyles();
  return (
    <Page
      etape={[2, 3]}
      pied={
        <>
          <View style={styles.note}>
            <Icone nom="cadenas" taille={16} couleur={theme.colors.lien} />
            <Text style={styles.petit}>{amour} la verra seulement après avoir répondu à son tour.</Text>
          </View>
          <Bouton onPress={() => router.push('/compte')}>Valider ma réponse</Bouton>
        </>
      }>
      <Icone nom="coeur" taille={44} couleur={theme.colors.rose} />
      <H1>Quel petit geste de {amour} te fait toujours sourire ?</H1>
      <Champ label="Ta réponse" placeholder="Écris ta réponse…" value={reponse} onChangeText={(t) => maj({ reponse: t })} multiline style={{ minHeight: 120, textAlignVertical: 'top', paddingTop: 14 }} />
      <Text style={styles.petit}>Besoin d’une idée ?</Text>
      <View style={styles.idees}>
        {IDEES.map((i) => (
          <Pastille key={i} onPress={() => maj({ reponse: i.slice(3) })}>
            {i}
          </Pastille>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  petit: { flex: 1, fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  idees: { gap: 8, alignItems: 'flex-start' },
  note: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
}));
