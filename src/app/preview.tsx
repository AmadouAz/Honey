import { router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { NotificationCard } from '@/components/honey-ui';
import { useAppState } from '@/state';

/** Lock screen: preview of the "hello" (type=coucou) and "date" (type=date) notifications. */
export default function Preview() {
  const { type } = useLocalSearchParams<{ type?: 'coucou' | 'date' }>();
  const { firstName, dates } = useAppState();
  const { theme } = useUnistyles();
  const now = new Date();
  const dayName = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const d = dates[dates.length - 1];
  return (
    <View style={styles.page}>
      <Text style={styles.dayName}>{dayName.charAt(0).toUpperCase() + dayName.slice(1)}</Text>
      <Text style={styles.hour}>{now.toTimeString().slice(0, 5)}</Text>
      <View style={styles.notification}>
        {type === 'date' && d ? (
          <NotificationCard title={`${firstName} a ajouté une date`} text={`${d.emoji} ${d.name}`} rightSide={<Text style={{ fontSize: 30 }}>{d.emoji}</Text>} onPress={() => router.replace('/date-received')} />
        ) : (
          <NotificationCard onPress={() => router.replace('/hello-received?notif=1')} />
        )}
      </View>
      <View style={styles.vibration}>
        <Icon name="notification" size={18} color={theme.colors.linkColor} />
        <Text style={styles.compact}>Vibration douce sur son téléphone</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  page: { flex: 1, backgroundColor: theme.colors.screen, paddingTop: rt.insets.top + 40, paddingHorizontal: 20, gap: 8, alignItems: 'stretch' },
  dayName: { fontFamily: theme.fonts.text, fontSize: 17, textAlign: 'center', color: theme.colors.softText },
  hour: { fontFamily: theme.fonts.title, fontSize: 84, lineHeight: 92, textAlign: 'center', color: theme.colors.text },
  notification: { marginTop: 40 },
  vibration: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 16 },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.linkColor },
}));
