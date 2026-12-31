import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Field, Badge } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function DateName() {
  const { brouillon, maj, amour } = useAppState();
  const nom = brouillon.nom ?? '';
  const idees = ['Notre anniversaire', 'Mon anniversaire', `Anniversaire de ${amour}`];
  return (
    <Page
      etape={[2, 3]}
      pied={
        <Button
          onPress={() => {
            if (nom.trim()) router.push('/date-when');
          }}>
          Continuer
        </Button>
      }>
      <H1>Comment l’appeler ?</H1>
      <Body>Un nom que vous reconnaîtrez tout de suite.</Body>
      <Field label="Nom de la date" value={nom} onChangeText={(t) => maj({ brouillon: { ...brouillon, nom: t } })} placeholder="Notre anniversaire" />
      <Text style={styles.label}>Des idées</Text>
      <View style={styles.pastilles}>
        {idees.map((i) => (
          <Badge key={i} choisi={nom === i} onPress={() => maj({ brouillon: { ...brouillon, nom: i } })}>
            {i}
          </Badge>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  label: { fontFamily: theme.fonts.texteGras, fontSize: 15, color: theme.colors.texteDoux, marginTop: 8 },
  pastilles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
}));
