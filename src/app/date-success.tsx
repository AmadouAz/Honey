import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Bouton, Lien } from '@/components/honey-ui';
import { Corps, H1, Page } from '@/components/page';
import { jourDe, moisCourt, useEtat } from '@/etat';

export default function DateSucces() {
  const { dates, amour } = useEtat();
  const d = dates[dates.length - 1];
  return (
    <Page
      retour={false}
      centre
      pied={
        <>
          <Bouton onPress={() => router.dismissTo('/nous')}>Voir mes dates</Bouton>
          <Lien onPress={() => router.replace('/date-type')}>Ajouter une autre date</Lien>
        </>
      }>
      <Text style={{ fontSize: 72 }}>{d?.emoji ?? '🎂'}</Text>
      <H1 centre>Date ajoutée !</H1>
      <Corps centre>C’est votre première date importante. {amour} en a été informé.</Corps>
      {d && (
        <View style={styles.recap}>
          <View style={styles.pastille}>
            <Text style={styles.jour}>{jourDe(d.date)}</Text>
            <Text style={styles.mois}>{moisCourt(d.date)}</Text>
          </View>
          <View>
            <Text style={styles.titre}>{`${d.emoji} ${d.nom}`}</Text>
            <Text style={styles.petit}>{amour} a reçu une notification</Text>
          </View>
        </View>
      )}
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  recap: { flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch', padding: 12, borderRadius: 20, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte, marginTop: 8 },
  pastille: { width: 44, height: 44, borderRadius: 12, backgroundColor: theme.colors.mielTeinte, alignItems: 'center', justifyContent: 'center' },
  jour: { fontFamily: theme.fonts.titre, fontSize: 16, lineHeight: 18, color: theme.colors.texteMiel },
  mois: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 14, color: theme.colors.texteMiel },
  titre: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
}));
