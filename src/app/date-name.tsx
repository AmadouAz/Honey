import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton, Champ, Pastille } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { useEtat } from '@/etat';

export default function DateNom() {
  const { brouillon, maj, amour } = useEtat();
  const nom = brouillon.nom ?? '';
  const idees = ['Notre anniversaire', 'Mon anniversaire', `Anniversaire de ${amour}`];
  return (
    <Page
      etape={[2, 3]}
      pied={
        <Bouton
          onPress={() => {
            if (nom.trim()) router.push('/date-quand');
          }}>
          Continuer
        </Bouton>
      }>
      <H1>Comment l’appeler ?</H1>
      <Corps>Un nom que vous reconnaîtrez tout de suite.</Corps>
      <Champ label="Nom de la date" value={nom} onChangeText={(t) => maj({ brouillon: { ...brouillon, nom: t } })} placeholder="Notre anniversaire" />
      <Text style={styles.label}>Des idées</Text>
      <View style={styles.pastilles}>
        {idees.map((i) => (
          <Pastille key={i} choisi={nom === i} onPress={() => maj({ brouillon: { ...brouillon, nom: i } })}>
            {i}
          </Pastille>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  label: { fontFamily: theme.fonts.texteGras, fontSize: 15, color: theme.colors.texteDoux, marginTop: 8 },
  pastilles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
}));
