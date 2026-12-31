import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { TopBar, CoupleCard, InvitationCard, QuestionCard, NextDate } from '@/components/honey-ui';
import { dateLongue, joursJusqua, useAppState } from '@/state';

export default function Accueil() {
  const { prenom, amour, lie, dates } = useAppState();
  const heure = new Date().getHours();
  const prochaine = dates.filter((d) => joursJusqua(d.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
  return (
    <SafeAreaView edges={['top']} style={styles.ecran}>
      <ScrollView contentContainerStyle={styles.contenu}>
        <TopBar prenom={prenom} onProfil={() => router.push('/settings')} onNotifs={() => router.push('/preview?type=coucou')} />
        <CoupleCard fond={lie ? (heure >= 20 || heure < 6 ? 'nocturne' : 'chaleureux') : 'chemin'} titre={`Toi & ${amour}`} />
        {lie ? (
          prochaine && <NextDate jours={String(joursJusqua(prochaine.date))} titre={`${prochaine.emoji} ${prochaine.nom}`} date={dateLongue(prochaine.date)} onPress={() => router.push(`/date-edit?id=${prochaine.id}`)} />
        ) : (
          <InvitationCard onPress={() => router.push('/invite')} />
        )}
        <QuestionCard question={`Quel petit geste de ${amour} te fait toujours sourire ?`} note={`${amour} la verra après avoir répondu.`} onPress={() => router.push('/daily-question')} />
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  contenu: { paddingHorizontal: 20, paddingTop: 16, gap: 20 },
}));
