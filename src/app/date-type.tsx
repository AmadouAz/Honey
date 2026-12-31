import { router } from 'expo-router';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, Badge } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { DATE_TYPES, useAppState } from '@/state';

export default function DateType() {
  const { draft, uppercase } = useAppState();
  const type = draft.type ?? 'anniversaire';
  const choose = (t: (typeof DATE_TYPES)[number]) => uppercase({ draft: { ...draft, type: t.id, emoji: t.emoji, name: draft.name ?? (t.id === 'anniversaire' ? 'Notre anniversaire' : t.name) } });
  return (
    <Page step={[1, 3]} footer={<Button onPress={() => router.push('/date-name')}>Continuer</Button>}>
      <H1>Quel type de date ?</H1>
      <Body>Choisis ce que vous voulez fêter.</Body>
      <View style={styles.badges}>
        {DATE_TYPES.map((t) => (
          <Badge key={t.id} chosen={type === t.id} onPress={() => choose(t)}>
            {`${t.emoji} ${t.name}`}
          </Badge>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create(() => ({ badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 } }));
