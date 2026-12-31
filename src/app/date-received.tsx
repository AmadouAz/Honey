import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Button, TextLink, Tag } from '@/components/honey-ui';
import { Page } from '@/components/page';
import { dateLongue, joursJusqua, useAppState } from '@/state';

/** Ouverture depuis la notification « Awa a ajouté une date ». */
export default function DateReceived() {
  const { dates, amour } = useAppState();
  const d = dates[dates.length - 1];
  if (!d) return null;
  const j = joursJusqua(d.date);
  return (
    <Page
      titre="Nouvelle date"
      pied={
        <>
          <Button onPress={() => router.back()}>{`💛 Envoyer un cœur à ${amour}`}</Button>
          <TextLink onPress={() => router.dismissTo('/us')}>Voir dans Nous</TextLink>
        </>
      }>
      <View style={styles.carte}>
        <Text style={{ fontSize: 56 }}>{d.emoji}</Text>
        <Text style={styles.titre}>{d.nom}</Text>
        <Text style={styles.date}>{dateLongue(d.date)}</Text>
        <Text style={styles.petit}>{`${d.emoji} Anniversaire${d.chaqueAnnee ? ' · Chaque année' : ''}`}</Text>
        <Tag>{j >= 0 ? `Dans ${j} jours` : `Il y a ${-j} jours`}</Tag>
      </View>
      {d.rappel && <Text style={styles.rappel}>🔔 Rappel 1 semaine avant{d.chaqueAnnee ? ', chaque année' : ''}</Text>}
    </Page>
  );
}

const styles = StyleSheet.create((theme) => ({
  carte: { alignItems: 'center', gap: 6, padding: 20, borderRadius: 28, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  titre: { fontFamily: theme.fonts.titre, fontSize: 28, color: theme.colors.texte },
  date: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.lien },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  rappel: { fontFamily: theme.fonts.texte, fontSize: 14, textAlign: 'center', color: theme.colors.texteDoux },
}));
