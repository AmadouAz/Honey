import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button, Field, Badge } from '@/components/honey-ui';
import { Page, H1 } from '@/components/page';
import { useAppState } from '@/state';

const IDEES = ['☀️ Ses messages du matin', '📞 Sa voix au téléphone', '😄 Ses blagues'];

export default function Question() {
  const { amour, reponse, maj } = useAppState();
  const { theme } = useUnistyles();
  return (
    <Page
      etape={[2, 3]}
      pied={
        <>
          <View style={styles.note}>
            <Icon nom="cadenas" taille={16} couleur={theme.colors.lien} />
            <Text style={styles.petit}>{amour} la verra seulement après avoir répondu à son tour.</Text>
          </View>
          <Button onPress={() => router.push('/account')}>Valider ma réponse</Button>
        </>
      }>
      <Icon nom="coeur" taille={44} couleur={theme.colors.rose} />
      <H1>Quel petit geste de {amour} te fait toujours sourire ?</H1>
      <Field label="Ta réponse" placeholder="Écris ta réponse…" value={reponse} onChangeText={(t) => maj({ reponse: t })} multiline style={{ minHeight: 120, textAlignVertical: 'top', paddingTop: 14 }} />
      <Text style={styles.petit}>Besoin d’une idée ?</Text>
      <View style={styles.idees}>
        {IDEES.map((i) => (
          <Badge key={i} onPress={() => maj({ reponse: i.slice(3) })}>
            {i}
          </Badge>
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
