import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { CoupleAvatars, Button, RoundButton, ImportantDate, Stat, Tag } from '@/components/honey-ui';
import { delayText, dayOf, daysUntil, shortMonth, useAppState } from '@/state';

export default function Us() {
  const { since, dates } = useAppState();
  const days = -daysUntil(since);
  const tier = Math.ceil((days + 1) / 100) * 100;
  const start = tier - 100;
  const sorted = [...dates].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Nous</Text>
          <RoundButton icon="settings" label="Réglages" onPress={() => router.push('/settings')} />
        </View>

        <View style={styles.summary}>
          <CoupleAvatars size={44} />
          <Text style={styles.days}>{days}</Text>
          <Text style={styles.daysLabel}>jours ensemble</Text>
          <View style={styles.track}>
            <View style={[styles.fillColor, { width: `${((days - start) / 100) * 100}%` }]} />
          </View>
          <Text style={styles.compact}>Plus que {tier - days} jours avant les {tier} jours</Text>
          <Tag>{`${tier} jours`}</Tag>
        </View>

        <Text style={styles.section}>Dates importantes</Text>
        {sorted.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Aucune date pour l’instant</Text>
            <Text style={styles.emptyText}>Ajoutez un anniversaire 🎂, une rencontre 💞 ou un voyage à venir ✈️</Text>
            <Button onPress={() => router.push('/date-type')}>+ Ajouter une date</Button>
          </View>
        ) : (
          <>
            {sorted.map((d, i) => (
              <ImportantDate key={d.id} dayName={dayOf(d.date)} monthLabel={shortMonth(d.date)} title={d.name} delay={delayText(d.date)} color={i % 2 === 0 ? 'honey' : 'rose'} onPress={() => router.push(`/date-edit?id=${d.id}`)} />
            ))}
            <Button variant="secondary" onPress={() => router.push('/date-type')}>
              + Ajouter une date
            </Button>
          </>
        )}

        <Text style={styles.section}>Votre série</Text>
        <View style={styles.stats}>
          <Stat value="12" label="jours de série" />
          <Stat value="48" label="cartes jouées" color="teal" />
          <Stat value="68 %" label="pareilles" color="rose" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: theme.fonts.title, fontSize: 30, color: theme.colors.text },
  summary: { alignItems: 'center', gap: 4, padding: 18, paddingVertical: 14, borderRadius: 28, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  days: { fontFamily: theme.fonts.title, fontSize: 48, lineHeight: 54, color: theme.colors.honey },
  daysLabel: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.text },
  track: { alignSelf: 'stretch', height: 8, borderRadius: 4, backgroundColor: theme.colors.cardBorder, overflow: 'hidden', marginVertical: 6 },
  fillColor: { height: '100%', backgroundColor: theme.colors.aqua },
  compact: { fontFamily: theme.fonts.text, fontSize: 14, color: theme.colors.softText },
  section: { fontFamily: theme.fonts.boldText, fontSize: 16, color: theme.colors.softText, marginTop: 8 },
  empty: { gap: 10, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.cardBorder, backgroundColor: theme.colors.card },
  emptyTitle: { fontFamily: theme.fonts.boldText, fontSize: 17, textAlign: 'center', color: theme.colors.text },
  emptyText: { fontFamily: theme.fonts.text, fontSize: 14, lineHeight: 20, textAlign: 'center', color: theme.colors.softText },
  stats: { flexDirection: 'row', gap: 10 },
}));
