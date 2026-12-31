import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { Button } from '@/components/honey-ui';
import { useFlow } from '@/flow';
import { Body, H1, Illus, Page } from '@/components/page';
import { askForNotifications } from '@/notifications';
import { useAppState } from '@/state';

export default function Notifications() {
  const { love } = useAppState();
  const { send } = useFlow();
  const { theme } = useUnistyles();
  const allow = async () => {
    await askForNotifications();
    send({ type: 'DONE' });
  };
  return (
    <Page back={false} center footer={<Button onPress={allow}>Oui, me prévenir</Button>}>
      <Illus name="hearts" size={170} />
      <H1 center>Savoir quand {love} pense à toi ?</H1>
      <Body center>Honey te prévient seulement pour les moments à deux : un « tu me manques », une réponse de {love}.</Body>
      <View style={styles.row}>
        <Icon name="notification" size={20} color={theme.colors.linkColor} />
        <Text style={styles.compact}>Vibration douce sur son téléphone</Text>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.linkColor },
}));
