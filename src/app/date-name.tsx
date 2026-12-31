import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Field, Badge } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function DateName() {
  const { draft, uppercase, love } = useAppState();
  const name = draft.name ?? '';
  const ideas = ['Notre anniversaire', 'Mon anniversaire', `Anniversaire de ${love}`];
  return (
    <Page
      step={[2, 3]}
      footer={
        <Button
          onPress={() => {
            if (name.trim()) router.push('/date-when');
          }}>
          Continuer
        </Button>
      }>
      <H1>Comment l’appeler ?</H1>
      <Body>Un nom que vous reconnaîtrez tout de suite.</Body>
      <Field label="Nom de la date" value={name} onChangeText={(t) => uppercase({ draft: { ...draft, name: t } })} placeholder="Notre anniversaire" />
      <Text style={styles.label}>Des idées</Text>
      <View style={styles.badges}>
        {ideas.map((i) => (
          <Badge key={i} chosen={name === i} onPress={() => uppercase({ draft: { ...draft, name: i } })}>
            {i}
          </Badge>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  label: { fontFamily: theme.fonts.boldText, fontSize: 15, color: theme.colors.softText, marginTop: 8 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
}));
