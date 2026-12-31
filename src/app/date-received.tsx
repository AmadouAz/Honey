import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, TextLink, Tag } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { longDate, daysUntil, useAppState } from '@/state';

/** Opened from the "Awa added a date" notification. */
export default function DateReceived() {
  const { dates, love } = useAppState();
  const d = dates[dates.length - 1];
  if (!d) return null;
  const j = daysUntil(d.date);
  return (
    <Page
      title="Nouvelle date"
      footer={
        <>
          <Button onPress={() => router.back()}>{`💛 Envoyer un cœur à ${love}`}</Button>
          <TextLink onPress={() => router.dismissTo('/us')}>Voir dans Nous</TextLink>
        </>
      }>
      <View style={styles.card}>
        <Text style={{ fontSize: 56 }}>{d.emoji}</Text>
        <Text style={styles.title}>{d.name}</Text>
        <Text style={styles.date}>{longDate(d.date)}</Text>
        <Text style={styles.compact}>{`${d.emoji} Anniversaire${d.everyYear ? ' · Chaque année' : ''}`}</Text>
        <Tag>{j >= 0 ? `Dans ${j} jours` : `Il y a ${-j} jours`}</Tag>
      </View>
      {d.reminder && <Text style={styles.reminder}>🔔 Rappel 1 semaine avant{d.everyYear ? ', chaque année' : ''}</Text>}
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: { alignItems: 'center', gap: 6, padding: 20, borderRadius: 28, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  title: { fontFamily: theme.fonts.title, fontSize: 28, color: theme.colors.text },
  date: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.linkColor },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  reminder: { fontFamily: theme.fonts.text, fontSize: 14, textAlign: 'center', color: theme.colors.softText },
}));
