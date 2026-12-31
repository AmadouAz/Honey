import { router } from 'expo-router';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Badge } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { TYPES_DATE, useAppState } from '@/state';

export default function DateType() {
  const { brouillon, maj } = useAppState();
  const type = brouillon.type ?? 'anniversaire';
  const choisir = (t: (typeof TYPES_DATE)[number]) => maj({ brouillon: { ...brouillon, type: t.id, emoji: t.emoji, nom: brouillon.nom ?? (t.id === 'anniversaire' ? 'Notre anniversaire' : t.nom) } });
  return (
    <Page etape={[1, 3]} pied={<Button onPress={() => router.push('/date-name')}>Continuer</Button>}>
      <H1>Quel type de date ?</H1>
      <Body>Choisis ce que vous voulez fêter.</Body>
      <View style={styles.pastilles}>
        {TYPES_DATE.map((t) => (
          <Badge key={t.id} choisi={type === t.id} onPress={() => choisir(t)}>
            {`${t.emoji} ${t.nom}`}
          </Badge>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create(() => ({ pastilles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 } }));
