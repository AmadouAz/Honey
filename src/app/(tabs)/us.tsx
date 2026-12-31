import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';

import { AvatarsCouple, Bouton, BoutonRond, DateImportante, Statistique, Tag } from '@/components/honey-ui';
import { delaiTexte, jourDe, joursJusqua, moisCourt, useEtat } from '@/etat';

export default function Nous() {
  const { depuis, dates } = useEtat();
  const jours = -joursJusqua(depuis);
  const palier = Math.ceil((jours + 1) / 100) * 100;
  const debut = palier - 100;
  const triees = [...dates].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <SafeAreaView edges={['top']} style={styles.ecran}>
      <ScrollView contentContainerStyle={styles.contenu}>
        <View style={styles.entete}>
          <Text style={styles.titre}>Nous</Text>
          <BoutonRond icone="reglages" label="Réglages" onPress={() => router.push('/reglages')} />
        </View>

        <View style={styles.bilan}>
          <AvatarsCouple taille={44} />
          <Text style={styles.jours}>{jours}</Text>
          <Text style={styles.joursLabel}>jours ensemble</Text>
          <View style={styles.piste}>
            <View style={[styles.remplissage, { width: `${((jours - debut) / 100) * 100}%` }]} />
          </View>
          <Text style={styles.petit}>Plus que {palier - jours} jours avant les {palier} jours</Text>
          <Tag>{`${palier} jours`}</Tag>
        </View>

        <Text style={styles.section}>Dates importantes</Text>
        {triees.length === 0 ? (
          <View style={styles.vide}>
            <Text style={styles.videTitre}>Aucune date pour l’instant</Text>
            <Text style={styles.videTexte}>Ajoutez un anniversaire 🎂, une rencontre 💞 ou un voyage à venir ✈️</Text>
            <Bouton onPress={() => router.push('/date-type')}>+ Ajouter une date</Bouton>
          </View>
        ) : (
          <>
            {triees.map((d, i) => (
              <DateImportante key={d.id} jour={jourDe(d.date)} mois={moisCourt(d.date)} titre={d.nom} delai={delaiTexte(d.date)} couleur={i % 2 === 0 ? 'honey' : 'rose'} onPress={() => router.push(`/date-modifier?id=${d.id}`)} />
            ))}
            <Bouton variante="secondaire" onPress={() => router.push('/date-type')}>
              + Ajouter une date
            </Bouton>
          </>
        )}

        <Text style={styles.section}>Votre série</Text>
        <View style={styles.stats}>
          <Statistique valeur="12" label="jours de série" />
          <Statistique valeur="48" label="cartes jouées" couleur="teal" />
          <Statistique valeur="68 %" label="pareilles" couleur="rose" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create((theme) => ({
  ecran: { flex: 1, backgroundColor: theme.colors.ecran },
  contenu: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, gap: 12 },
  entete: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titre: { fontFamily: theme.fonts.titre, fontSize: 30, color: theme.colors.texte },
  bilan: { alignItems: 'center', gap: 4, padding: 18, paddingVertical: 14, borderRadius: 28, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  jours: { fontFamily: theme.fonts.titre, fontSize: 48, lineHeight: 54, color: theme.colors.miel },
  joursLabel: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texte },
  piste: { alignSelf: 'stretch', height: 8, borderRadius: 4, backgroundColor: theme.colors.bordCarte, overflow: 'hidden', marginVertical: 6 },
  remplissage: { height: '100%', backgroundColor: theme.colors.aqua },
  petit: { fontFamily: theme.fonts.texte, fontSize: 14, color: theme.colors.texteDoux },
  section: { fontFamily: theme.fonts.texteGras, fontSize: 16, color: theme.colors.texteDoux, marginTop: 8 },
  vide: { gap: 10, padding: 16, borderRadius: 22, borderWidth: 1.5, borderColor: theme.colors.bordCarte, backgroundColor: theme.colors.carte },
  videTitre: { fontFamily: theme.fonts.texteGras, fontSize: 17, textAlign: 'center', color: theme.colors.texte },
  videTexte: { fontFamily: theme.fonts.texte, fontSize: 14, lineHeight: 20, textAlign: 'center', color: theme.colors.texteDoux },
  stats: { flexDirection: 'row', gap: 10 },
}));
