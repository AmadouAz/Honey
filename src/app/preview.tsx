import { router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { Icon } from '@/components/icon';
import { NotificationCard } from '@/components/honey-ui';
import { useAppState } from '@/state';

/** Écran verrouillé : aperçu des notifications « coucou » (type=coucou) et « date » (type=date). */
export default function Preview() {
  const { type } = useLocalSearchParams<{ type?: 'coucou' | 'date' }>();
  const { prenom, dates } = useAppState();
  const { theme } = useUnistyles();
  const maintenant = new Date();
  const jour = maintenant.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const d = dates[dates.length - 1];
  return (
    <View style={styles.page}>
      <Text style={styles.jour}>{jour.charAt(0).toUpperCase() + jour.slice(1)}</Text>
      <Text style={styles.heure}>{maintenant.toTimeString().slice(0, 5)}</Text>
      <View style={styles.notif}>
        {type === 'date' && d ? (
          <NotificationCard titre={`${prenom} a ajouté une date`} texte={`${d.emoji} ${d.nom}`} droite={<Text style={{ fontSize: 30 }}>{d.emoji}</Text>} onPress={() => router.replace('/date-received')} />
        ) : (
          <NotificationCard onPress={() => router.replace('/hello-received?notif=1')} />
        )}
      </View>
      <View style={styles.vibration}>
        <Icon nom="notif" taille={18} couleur={theme.colors.lien} />
        <Text style={styles.petit}>Vibration douce sur son téléphone</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  page: { flex: 1, backgroundColor: theme.colors.ecran, paddingTop: rt.insets.top + 40, paddingHorizontal: 20, gap: 8, alignItems: 'stretch' },
  jour: { fontFamily: theme.fonts.texte, fontSize: 17, textAlign: 'center', color: theme.colors.texteDoux },
  heure: { fontFamily: theme.fonts.titre, fontSize: 84, lineHeight: 92, textAlign: 'center', color: theme.colors.texte },
  notif: { marginTop: 40 },
  vibration: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 16 },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.lien },
}));
