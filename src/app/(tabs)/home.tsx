import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { TopBar, CoupleCard, InvitationCard, QuestionCard, NextDate } from '@/components/honey-ui';
import { longDate, daysUntil, useAppState } from '@/state';

export default function Home() {
  const { firstName, love, linked, dates } = useAppState();
  const hour = new Date().getHours();
  const upcoming = dates.filter((d) => daysUntil(d.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <TopBar firstName={firstName} onProfile={() => router.push('/settings')} onNotifications={() => router.push('/preview?type=coucou')} />
        <CoupleCard background={linked ? (hour >= 20 || hour < 6 ? 'night' : 'warm') : 'path'} title={`Toi & ${love}`} />
        {linked ? (
          upcoming && <NextDate days={String(daysUntil(upcoming.date))} title={`${upcoming.emoji} ${upcoming.name}`} date={longDate(upcoming.date)} onPress={() => router.push(`/date-edit?id=${upcoming.id}`)} />
        ) : (
          <InvitationCard onPress={() => router.push('/invite')} />
        )}
        <QuestionCard question={`Quel petit geste de ${love} te fait toujours sourire ?`} note={`${love} la verra après avoir répondu.`} onPress={() => router.push('/daily-question')} />
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.screen },
  content: { paddingHorizontal: 20, paddingTop: 16, gap: 20 },
}));
