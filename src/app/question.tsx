import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button, Field, Badge } from '@/components/honey-ui';
import { Page, H1 } from '@/components/page';
import { useAppState } from '@/state';

const IDEAS = ['☀️ Ses messages du matin', '📞 Sa voix au téléphone', '😄 Ses blagues'];

export default function Question() {
  const { love, answer, uppercase } = useAppState();
  const { theme } = useUnistyles();
  return (
    <Page
      step={[2, 3]}
      footer={
        <>
          <View style={styles.note}>
            <Icon name="lock" size={16} color={theme.colors.linkColor} />
            <Text style={styles.compact}>{love} la verra seulement après avoir répondu à son tour.</Text>
          </View>
          <Button onPress={() => router.push('/account')}>Valider ma réponse</Button>
        </>
      }>
      <Icon name="heart" size={44} color={theme.colors.rose} />
      <H1>Quel petit geste de {love} te fait toujours sourire ?</H1>
      <Field label="Ta réponse" placeholder="Écris ta réponse…" value={answer} onChangeText={(t) => uppercase({ answer: t })} multiline style={{ minHeight: 120, textAlignVertical: 'top', paddingTop: 14 }} />
      <Text style={styles.compact}>Besoin d’une idée ?</Text>
      <View style={styles.ideas}>
        {IDEAS.map((i) => (
          <Badge key={i} onPress={() => uppercase({ answer: i.slice(3) })}>
            {i}
          </Badge>
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  compact: { flex: 1, fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  ideas: { gap: 8, alignItems: 'flex-start' },
  note: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
}));
