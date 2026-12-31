import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, TextLink } from '@/components/honey-ui';
import { Body, H1, Page } from '@/components/page';
import { dayOf, shortMonth, useAppState } from '@/state';

export default function DateSuccess() {
  const { dates, love } = useAppState();
  const d = dates[dates.length - 1];
  return (
    <Page
      back={false}
      center
      footer={
        <>
          <Button onPress={() => router.dismissTo('/us')}>Voir mes dates</Button>
          <TextLink onPress={() => router.replace('/date-type')}>Ajouter une autre date</TextLink>
        </>
      }>
      <Text style={{ fontSize: 72 }}>{d?.emoji ?? '🎂'}</Text>
      <H1 center>Date ajoutée !</H1>
      <Body center>C’est votre première date importante. {love} en a été informé.</Body>
      {d && (
        <View style={styles.recap}>
          <View style={styles.badge}>
            <Text style={styles.dayName}>{dayOf(d.date)}</Text>
            <Text style={styles.monthLabel}>{shortMonth(d.date)}</Text>
          </View>
          <View>
            <Text style={styles.title}>{`${d.emoji} ${d.name}`}</Text>
            <Text style={styles.compact}>{love} a reçu une notification</Text>
          </View>
        </View>
      )}
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  recap: { flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch', padding: 12, borderRadius: 20, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card, marginTop: 8 },
  badge: { width: 44, height: 44, borderRadius: 12, backgroundColor: theme.colors.honeyTint, alignItems: 'center', justifyContent: 'center' },
  dayName: { fontFamily: theme.fonts.title, fontSize: 16, lineHeight: 18, color: theme.colors.honeyText },
  monthLabel: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 14, color: theme.colors.honeyText },
  title: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
}));
